import { useState } from "react";

function SearchVehicle({ onSearch }) {

    const [vehicleNo, setVehicleNo] = useState("");

    const handleSearch = () => {

        if (vehicleNo.trim() === "") {

            alert("Please enter vehicle number");

            return;
        }

        onSearch(vehicleNo.toUpperCase());

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="glass p-5">

                        <h3 className="text-center mb-4">

                            <i className="bi bi-search me-2"></i>

                            Search Vehicle

                        </h3>

                        <label className="form-label">

                            Vehicle Number

                        </label>

                        <div className="input-group input-group-lg">

                            <span className="input-group-text">

                                🚗

                            </span>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Example : AP39AB1234"
                                value={vehicleNo}
                                onChange={(e) =>
                                    setVehicleNo(e.target.value.toUpperCase())
                                }
                            />

                        </div>

                        <button
                            className="btn btn-primary btn-lg w-100 mt-4 search-btn"
                            onClick={handleSearch}
                        >

                            <i className="bi bi-search me-2"></i>

                            Search Vehicle

                        </button>

                        <div className="mt-4">

                            <small className="text-light">

                                <strong>Try:</strong>

                            </small>

                            <div className="mt-2">

                                <span className="badge bg-light text-dark me-2">

                                    AP39AB1234

                                </span>

                                <span className="badge bg-light text-dark me-2">

                                    TS09XY5678

                                </span>

                                <span className="badge bg-light text-dark">

                                    MH12AB1234

                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default SearchVehicle;