function Loader() {

    return (

        <div className="text-center mt-5">

            <div
                className="spinner-border text-light"
                style={{
                    width: "4rem",
                    height: "4rem"
                }}
            ></div>

            <h4 className="mt-4">

                Fetching Vehicle Details...

            </h4>

        </div>

    );

}

export default Loader;