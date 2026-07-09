<!DOCTYPE html>
<html>
<head>
    <title>School Management System</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f4f4f4; padding: 20px; }
        .card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); max-width: 800px; margin: auto; }
        h2 { color: #333; text-align: center; }
        button { background-color: #007bff; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-size: 16px; margin-bottom: 20px; }
        button:hover { background-color: #0056b3; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; background: white; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #007bff; color: white; text-transform: uppercase; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        tr:hover { background-color: #f1f1f1; }
    </style>
</head>
<body>

    <div class="card">
        <h2>School Management System - Student Records</h2>
        
        <!-- Data Fetch Karne ka Button -->
        <button onclick="fetchStudents()">View All Students</button>

        <table id="studentTable">
            <thead>
                <tr>
                    <th>Student ID</th>
                    <th>Full Name</th>
                    <th>Class</th>
                </tr>
            </thead>
            <tbody id="tableBody">
                <!-- Data yahan show hoga -->
            </tbody>
        </table>
    </div>

    <script>
        async function fetchStudents() {
            try {
                // Node.js Backend se data mangwana
                const response = await fetch('http://localhost:3000/students');
                const data = await response.json();
                
                const tableBody = document.getElementById('tableBody');
                
                // Pehle se mojood data ko saaf (clear) karna
                tableBody.innerHTML = "";
                
                // Check agar database khali hai
                if (data.length === 0) {
                    tableBody.innerHTML = "<tr><td colspan='3' style='text-align:center;'>No data found in Oracle Database</td></tr>";
                    return;
                }

                // Database se aaye har student ke liye table row banana
                // Note: Oracle column names Capital mein bhejta hai (STUDENT_ID, FIRST_NAME)
                data.forEach(student => {
                    const row = `<tr>
                        <td>${student.STUDENT_ID || student.Student_ID}</td>
                        <td>${student.FIRST_NAME || student.First_Name}</td>
                        <td>${student.CLASS || student.Class}</td>
                    </tr>`;
                    tableBody.innerHTML += row;
                });

            } catch (error) {
                console.error("Error:", error);
                alert("Error: Backend server chal raha hai? Console check karein.");
            }
        }
    </script>
</body>
</html>
