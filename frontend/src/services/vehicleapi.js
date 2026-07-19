import axios from "axios";

const BASE_URL =
  "http://localhost:5000/api/vehicle";

export const getVehicleByNumber =
  async (vehicleNo) => {

    const response =
      await axios.get(
        `${BASE_URL}/${vehicleNo}`
      );

    return response.data;
  };