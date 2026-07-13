const catalyst = require("zcatalyst-sdk-node");

module.exports = async (context, basicIO) => {

    try {

        const app = catalyst.initialize(context);

        const datastore = app.datastore();

        const table = datastore.table("52063000000025159");

        const row = {

            offender_name: basicIO.getArgument("offender_name"),
            age: parseInt(basicIO.getArgument("age")) || 0,
            district_name: basicIO.getArgument("district_name"),
            repeat_offender: basicIO.getArgument("repeat_offender"),
            gang_name: basicIO.getArgument("gang_name"),
            mobile_number: basicIO.getArgument("mobile_number"),
            address: basicIO.getArgument("address"),
            risk_level: basicIO.getArgument("risk_level"),
            photo_url: basicIO.getArgument("photo_url") || ""

        };

        await table.insertRow(row);

        basicIO.write(JSON.stringify({
            success: true,
            message: "Offender Saved Successfully"
        }));

    } catch (err) {

        console.log(err);

        basicIO.write(JSON.stringify({
            success: false,
            error: err.message
        }));

    }

    context.close();

};