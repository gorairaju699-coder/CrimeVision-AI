const catalyst = require("zcatalyst-sdk-node");

module.exports = async (context, basicIO) => {

    const app = catalyst.initialize(context);

    try {

        const datastore = app.datastore();

        basicIO.write(JSON.stringify({
            success: true,
            message: "Data Store Connected Successfully"
        }));

    } catch (err) {

        basicIO.write(JSON.stringify({
            success: false,
            error: err.message
        }));

    }

    context.close();
};catalyst 