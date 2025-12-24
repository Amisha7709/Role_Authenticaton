export default function PatientPage() {
    return (
        <div className="min-h-screen to-gray-100 p-10">
            <h1 className="text-4xl font-bold mb-8 text-blue-600">Patient Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
                    <h2 className="text-xl font-semibold mb-2">Upcoming Appointment</h2>
                    <p className="text-gray-600 text-lg">2 Appointments</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
                    <h2 className="text-xl font-semibold mb-2">Prescriptions</h2>
                    <p className="text-gray-600 text-lg">5 Active</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
                    <h2 className="text-xl font-semibold mb-2">Medical History</h2>
                    <p className="text-gray-600 text-lg">12 Records</p>
                </div>
            </div>

            <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">Next Appointments</h2>

                <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-xl flex justify-between items-center">
                        <span className="font-medium">Dr. A.K Sharma - Cardiology - 09:00 AM</span>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-xl flex justify-between items-center">
                        <span className="font-medium">Dr. Priya Mehta - Neurology - 11:00 AM</span>
                    </div>
                </div>
            </div>

            <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">Health Tips</h2>
                <ul className="list-disc ml-6 text-gray-700 space-y-2">
                    <li>Drink at least 8 glasses of water every day.</li>
                    <li>Walk 30 minutes daily to improve heart health.</li>
                    <li>Maintain a balanced diet rich in nutrients.</li>
                </ul>
            </div>
        </div>
    );
}