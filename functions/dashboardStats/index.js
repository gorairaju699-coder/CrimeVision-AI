const catalyst = require('zcatalyst-sdk-node');

module.exports = async (context, basicIO) => {

    try {

        const catalystApp = catalyst.initialize(context);
        const zcql = catalystApp.zcql();

        const query = "SELECT COUNT(ROWID) AS total FROM FIR_Table";

        const response = await zcql.executeZCQLQuery(query);

        const totalFIR = response[0].FIR_Table["COUNT(ROWID)"];

        basicIO.write(JSON.stringify({
            success: true,
            totalFIR: totalFIR
        }));

    } catch (error) {

        basicIO.write(JSON.stringify({
            success: false,
            message: error.message
        }));

    }

    context.close();

};