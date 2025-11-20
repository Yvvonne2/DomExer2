// Task 1: Update Name
document.getElementById('updateNameBtn').addEventListener('click', function() {
    const newName = prompt('Enter new name:', 'Yvvonne Mthiyane');
    if (newName !== null && newName.trim() !== '') {
        document.getElementById('profileName').textContent = newName;
    }
});

// Task 1: Update Role
document.getElementById('updateRoleBtn').addEventListener('click', function() {
    const newRole = prompt('Enter new role:', 'Frontend Developer');
    if (newRole !== null && newRole.trim() !== '') {
        document.getElementById('profileRole').textContent = newRole;
    }
});

// Task 2: Toggle Active Status
document.getElementById('toggleStatusBtn').addEventListener('click', function() {
    document.getElementById('profileCard').classList.toggle('active-status');
});

// Task 3: Change Profile Image
document.getElementById('changeImageBtn').addEventListener('click', function() {
    const newImageUrl = prompt('Enter new image URL:', 'images/owner.jpg');
    if (newImageUrl !== null && newImageUrl.trim() !== '') {
        document.getElementById('profileImage').src = newImageUrl;
    }
});