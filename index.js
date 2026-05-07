const axios = require('axios');

// ================== CONFIGURATION ==================
const tasks = [
    {
        name: "GuaranteeGram - FiveSim",
        method: "GET",
        url: "https://guaranteegram.com/sms/fivesim",
        interval: 30000,        // every 30 seconds
    },
    {
        name: "GuaranteeGram - SmsBus",
        method: "GET",
        url: "https://guaranteegram.com/sms/smsbus",
        interval: 30000,        // every 30 seconds
    },
    {
        name: "GramSocialz - SmsBus",
        method: "GET",
        url: "https://gramsocialz.com/sms/smsbus",
        interval: 30000,        // every 30 seconds
    },
    {
        name: "GramSocialz - FiveSim",
        method: "GET",
        url: "https://gramsocialz.com/sms/fivesim",
        interval: 30000,        // every 30 seconds
    },
    /*{
        name: "GuaranteeGram - boasting checker",
        method: "GET",
        url: "https://guaranteegram.com/status/check",
        interval: 60000,       // every 60 seconds
    },
    {
        name: "GramSocialz - boasting checker",
        method: "GET",
        url: "https://gramsocialz.com/status/check",
        interval: 60000,       // every 60 seconds
    },*/
];

// Global axios instance
const http = axios.create({
    timeout: 10000,
});

// ================== MAIN FUNCTION ==================
async function executeTask(task) {
    const start = Date.now();
    try {
        let response;

        if (task.method === "GET") {
            response = await http.get(task.url);
        } else if (task.method === "POST") {
            response = await http.post(task.url, task.body || {}, {
                headers: task.headers || {}
            });
        }

        //console.log(`✅ [${task.name}] Success (${Date.now() - start}ms)`);
        // console.log(response.data);   // Uncomment if you want to see response

    } catch (error) {
        console.error(`❌ [${task.name}] Failed:`, 
            error.response?.status || error.message);
    }
}

// ================== START POLLER ==================
function startPoller() {
    console.log("🚀 SMS Poller Started - Running every second...\n");

    tasks.forEach(task => {
        // Run immediately
        executeTask(task);

        // Then run every X ms
        setInterval(() => {
            executeTask(task);
        }, task.interval);
    });
}

// Start the app
startPoller();