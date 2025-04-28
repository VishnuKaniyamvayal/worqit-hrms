const ZKLib = require('node-zklib');

const zkInstance = new ZKLib('192.168.1.201', 4370, 5200, 5000);

let lastFetchTime = null;

const fetchNewPunches = async () => {
    try {
        await zkInstance.createSocket();

        const allLogs = (await zkInstance.getAttendances()).data;

        const newLogs = allLogs.filter(log => {
            const logTime = new Date(log.recordTime);
            return !lastFetchTime || logTime > lastFetchTime;
        });

        if (newLogs.length > 0) {

            // console.log(`🔔 New Punches @ ${new Date().toLocaleString()}`);

            // newLogs.forEach(log => {
            //     console.log(`👤 User: ${log.deviceUserId}, Time: ${new Date(log.recordTime).toLocaleString()}, IP: ${log.ip}`);
            // });

            // handle punch in logic

            lastFetchTime = new Date(newLogs[newLogs.length - 1].recordTime);
        } else {
            console.log("⏱ No new punches found.");
        }

        await zkInstance.disconnect();
    } catch (err) {
        console.error("❌ Error:", err.message || err);
    }
};

// Start immediately and run every 5 seconds
fetchNewPunches();
setInterval(fetchNewPunches, 5 * 1000);
