function DashboardCards({ vehicle }) {

    const pendingEMI =
        vehicle.totalEMI - vehicle.paidEMI;

    const cards = [

        {
            title: "Loan Amount",
            value: `₹${vehicle.loanAmount.toLocaleString()}`,
            icon: "bi-bank",
            color: "primary"
        },

        {
            title: "EMI Amount",
            value: `₹${vehicle.emiAmount.toLocaleString()}`,
            icon: "bi-cash-stack",
            color: "success"
        },

        {
            title: "Paid EMI",
            value: vehicle.paidEMI,
            icon: "bi-check-circle-fill",
            color: "info"
        },

        {
            title: "Pending EMI",
            value: pendingEMI,
            icon: "bi-hourglass-split",
            color: "danger"
        }

    ];

    return (

        <div className="row mt-4">

            {

                cards.map((card, index) => (

                    <div
                        className="col-lg-3 col-md-6 mb-4"
                        key={index}
                    >

                        <div className="card dashboard-card">

                            <div className="card-body text-center">

                                <i
                                    className={`bi ${card.icon} fs-1 text-${card.color}`}
                                ></i>

                                <h6 className="mt-3">

                                    {card.title}

                                </h6>

                                <h4>

                                    {card.value}

                                </h4>

                            </div>

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default DashboardCards;