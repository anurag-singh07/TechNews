// script.js
function generateMarksheet() {
    // Get the input values
    var studentName = document.getElementById('studentName').value;
    var rollNumber = document.getElementById('rollNumber').value;
    var maths = document.getElementById('maths').value;
    var physics = document.getElementById('physics').value;
    var chemistry = document.getElementById('chemistry').value;
    var biology = document.getElementById('biology').value || 'NA'; // Handle optional subject
    var english = document.getElementById('english').value;

    // Display in results area
    document.getElementById('nameDisplay').textContent = 'Name: ' + studentName;
    document.getElementById('rollDisplay').textContent = 'Roll Number: ' + rollNumber;
    document.getElementById('mathsMarks').textContent = maths;
    document.getElementById('physicsMarks').textContent = physics;
    document.getElementById('chemistryMarks').textContent = chemistry;
    document.getElementById('mechanicalMarks').textContent = mechanical;
    document.getElementById('softSkillsMarks').textContent = softSkills;

    // Show results
    document.getElementById('results').style.display = 'block';
}
