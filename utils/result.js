function createResult(err, data) {
    if (err) {
        return {
            status: "error",
            error: err.message || err
        }
    }

    return {
        status: "success",
        data: data
    }
}

module.exports = { createResult }
