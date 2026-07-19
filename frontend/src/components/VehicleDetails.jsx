import DashboardCards from "./DashboardCards";

function VehicleDetails({ vehicle }) {

    const progress =
        (vehicle.paidEMI / vehicle.totalEMI) * 100;

    return (

        <div className="container mt-5">

            <div className="glass p-4">

                <div className="d-flex justify-content-between align-items-center">

                    <div>

                        <h2>

                            🚗 {vehicle.vehicleModel}

                        </h2>

                        <p>

                            Owner : {vehicle.ownerName}

                        </p>

                        <p>

                            Vehicle Number : {vehicle.vehicleNo}

                        </p>

                    </div>

                    <div>

                        <span className="badge bg-success p-3">

                            Loan Active

                        </span>

                    </div>

                </div>

                <hr />

                <DashboardCards vehicle={vehicle} />

                <div className="mt-5">

                    <h4>

                        Loan Progress

                    </h4>

                    <div
                        className="progress"
                        style={{ height: "30px" }}
                    >

                        <div
                            className="progress-bar progress-bar-striped progress-bar-animated"
                            style={{
                                width: `${progress}%`
                            }}
                        >

                            {progress.toFixed(1)}%

                        </div>

                    </div>

                </div>

                <div className="mt-5">

                    <div className="alert alert-warning">

                        <h5>

                            📅 Next EMI Date

                        </h5>

                        {vehicle.nextEMIDate}

                    </div>

                </div>

            </div>

        </div>

    );

}

export default VehicleDetails;