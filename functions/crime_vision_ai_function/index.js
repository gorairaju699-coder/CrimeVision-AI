const catalyst = require("zcatalyst-sdk-node");

module.exports = async (context, basicIO) => {

    try {

        const app = catalyst.initialize(context);

        const datastore = app.datastore();

        const table = datastore.table("52063000000024788");
        console.log("Incident Time:", basicIO.getArgument("incident_time"));

        const row = {
            fir_number: basicIO.getArgument("fir_number"),
            fir_date: basicIO.getArgument("fir_date"),
            complainant_name: basicIO.getArgument("complainant_name"),
            mobile_number: basicIO.getArgument("mobile_number"),
            district: basicIO.getArgument("district"),
            police_station: basicIO.getArgument("police_station"),
            crime_type: basicIO.getArgument("crime_type"),
           incident_time: basicIO.getArgument("incident_time").replace("T", " ") + ":00",
            description: basicIO.getArgument("description")
        };

        await table.insertRow(row);

        basicIO.write(JSON.stringify({
            success: true,
            message: "FIR Saved Successfully"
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