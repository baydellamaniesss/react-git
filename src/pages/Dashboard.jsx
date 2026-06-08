import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";


export default function Dashboard() {
    return (
        <div id="dashboard-container" className="mt-6">
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

                <div className="flex items-center bg-white rounded-xl shadow p-5 space-x-4">
                    <div className="bg-green-500 text-white p-4 rounded-full text-xl">
                        <FaShoppingCart />
                    </div>
                    <div>
                        <p className="text-xl font-semibold">75</p>
                        <p className="text-gray-400 text-sm">Total Orders</p>
                    </div>
                </div>

                <div className="flex items-center bg-white rounded-xl shadow p-5 space-x-4">
                    <div className="bg-blue-500 text-white p-4 rounded-full text-xl">
                        <FaTruck />
                    </div>
                    <div>
                        <p className="text-xl font-semibold">175</p>
                        <p className="text-gray-400 text-sm">Total Delivered</p>
                    </div>
                </div>

                <div className="flex items-center bg-white rounded-xl shadow p-5 space-x-4">
                    <div className="bg-red-500 text-white p-4 rounded-full text-xl">
                        <FaBan />
                    </div>
                    <div>
                        <p className="text-xl font-semibold">40</p>
                        <p className="text-gray-400 text-sm">Total Canceled</p>
                    </div>
                </div>

                <div className="flex items-center bg-white rounded-xl shadow p-5 space-x-4">
                    <div className="bg-yellow-400 text-white p-4 rounded-full text-xl">
                        <FaDollarSign />
                    </div>
                    <div>
                        <p className="text-xl font-semibold">Rp.128</p>
                        <p className="text-gray-400 text-sm">Total Revenue</p>
                    </div>
                </div>

            </div>
        </div>
    );
}