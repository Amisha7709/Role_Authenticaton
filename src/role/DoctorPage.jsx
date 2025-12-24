export default function DoctorPage() {

    return (
        <div className="min-h-screen bg-gray-100 p-10">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
                    <h2 className="text-xl font-semibold mb-2">Today's Appointments</h2>
                    <p className="text-gray-600 text-lg">12 Patients</p>
                </div>


                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
                    <h2 className="text-xl font-semibold mb-2">Pending Reports</h2>
                    <p className="text-gray-600 text-lg">5 Reports</p>
                </div>


                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
                    <h2 className="text-xl font-semibold mb-2">New Messages</h2>
                    <p className="text-gray-600 text-lg">3 Messages</p>
                </div>
            </div>


            <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">Upcoming Appointments</h2>

                <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-xl flex justify-between items-center">
                        <span className="font-medium">John Doe - 10:00 AM</span>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700">View</button>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-xl flex justify-between items-center">
                        <span className="font-medium">Emily Clark - 11:15 AM</span>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700">View</button>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-xl flex justify-between items-center">
                        <span className="font-medium">Michael Smith - 12:30 PM</span>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700">View</button>
                    </div>
                </div>
            </div>
        </div>
    );
}