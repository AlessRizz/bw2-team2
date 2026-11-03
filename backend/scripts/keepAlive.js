require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });

async function pingPostgres(databaseUrl) {
    const { Pool } = require("pg");
    const pool = new Pool({
        connectionString: databaseUrl,
        ssl: { rejectUnauthorized: false }
    });

    console.log("⏳ Connessione diretta a PostgreSQL/Supabase in corso...");
    const client = await pool.connect();
    try {
        // 1. Assicura l'esistenza di una tabella per tracciare i ping di keep-alive
        await client.query(`
            CREATE TABLE IF NOT EXISTS _keepalive (
                id INT PRIMARY KEY,
                last_ping TIMESTAMP WITH TIME ZONE DEFAULT NOW()
            );
        `);

        // 2. Esegue una scrittura reale (upsert) per generare transazioni, log WAL e attività I/O
        const upsertRes = await client.query(`
            INSERT INTO _keepalive (id, last_ping)
            VALUES (1, NOW())
            ON CONFLICT (id) DO UPDATE SET last_ping = NOW()
            RETURNING last_ping;
        `);

        // 3. Esegue letture reali sulle tabelle dell'applicazione per aggiornare le statistiche (pg_stat_user_tables)
        const usersCountRes = await client.query("SELECT COUNT(*) AS count FROM users;");
        const eventsCountRes = await client.query("SELECT COUNT(*) AS count FROM events;");

        console.log("✅ Ping a Supabase (via PostgreSQL) eseguito con successo!");
        console.log("🕒 Ultimo heartbeat registrato:", upsertRes.rows[0].last_ping);
        console.log(`📊 Dati verificati nel DB -> Utenti: ${usersCountRes.rows[0].count}, Eventi: ${eventsCountRes.rows[0].count}`);
    } finally {
        client.release();
        await pool.end();
    }
}

async function pingRestApi(supabaseUrl, supabaseKey) {
    console.log("⏳ Richiesta REST API a Supabase in corso...");
    const cleanUrl = supabaseUrl.replace(/\/$/, "");
    const response = await fetch(`${cleanUrl}/rest/v1/events?select=id,title&limit=1`, {
        method: "GET",
        headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`
        }
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Risposta API non riuscita (HTTP ${response.status}): ${text}`);
    }

    console.log("✅ Ping a Supabase (via REST API) eseguito con successo! HTTP Status:", response.status);
}

async function main() {
    const databaseUrl = process.env.DATABASE_URL;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

    let executed = false;

    if (databaseUrl) {
        await pingPostgres(databaseUrl);
        executed = true;
    }

    if (supabaseUrl && supabaseKey) {
        await pingRestApi(supabaseUrl, supabaseKey);
        executed = true;
    }

    if (!executed) {
        console.error("❌ Errore: Nessuna credenziale trovata.");
        console.error("Configura 'DATABASE_URL' oppure 'SUPABASE_URL' e 'SUPABASE_ANON_KEY' nei GitHub Secrets o nel file .env.");
        process.exit(1);
    }
}

main().catch((err) => {
    console.error("❌ Errore durante l'esecuzione del ping:", err.message);
    process.exit(1);
});
