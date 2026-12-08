
function sendError(res, status, message) {
    return res.status(status).json({ error: message });
}


function sendResults(res, data, notFoundMessage) {
    const empty = data === undefined || data === null || (Array.isArray(data) && data.length === 0);
    if (empty) {
        return sendError(res, 404, notFoundMessage);
    }
    return res.json(data);
}


function toInteger(value) {
    const text = String(value).trim();
    return /^-?\d+$/.test(text) ? Number(text) : null;
}


function parseYearRange(res, minParam, maxParam) {
    const min = toInteger(minParam);
    const max = toInteger(maxParam);
    if (min === null || max === null) {
        sendError(res, 400, `Years must be numbers (received "${minParam}" and "${maxParam}")`);
        return null;
    }
    if (min > max) {
        sendError(res, 400, `Minimum year ${min} is greater than maximum year ${max}`);
        return null;
    }
    return { min, max };
}

function equalsIgnoreCase(a, b) {
    return String(a ?? "").toLowerCase() === String(b ?? "").toLowerCase();
}

module.exports = { sendError, sendResults, toInteger, parseYearRange, equalsIgnoreCase };
