import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchVehicle from "./components/SearchVehicle";
import VehicleDetails from "./components/VehicleDetails";
import Loader from "./components/Loader";
import { ToastContainer } from "react-toastify";
import { getVehicleByNumber } from "./services/vehicleapi";

function App() {
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchVehicle = async (vehicleNo) => {
    setError("");
    setVehicle(null);
    setLoading(true);

    try {
      const data = await getVehicleByNumber(vehicleNo);
      setVehicle(data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? "Vehicle not found. Please try a different vehicle number."
          : "Unable to load vehicle data. Make sure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (

<>
    <Navbar />

    <Hero />

    <SearchVehicle
        onSearch={searchVehicle}
    />

    {loading &&

        <Loader />

    }

    {error &&

        <div className="container mt-4">

            <div className="alert alert-danger">

                {error}

            </div>

        </div>

    }

    {vehicle &&

        <VehicleDetails vehicle={vehicle} />

    }
<ToastContainer
position="top-right"
theme="dark"
/>
</>

);
}

export default App;