// Convert hierarchical familyTree into flat people array
function convertTree(node, parentId = null, people = [], idCounter = { value: 1 }) {
    // Split node name into two parts if there is a "&" (spouse scenario)
    let [person1Name, person2Name] = node.name.split("&").map(n => n.trim());

    // Create first person object
    const person1 = {
        id: idCounter.value++,           // Assign unique ID
        name: person1Name,               // Set name
        gender: "Unknown",               // Default gender
        generation: 0,                   // Default generation
        spouse: null,                    // Initially no spouse
        children: [],                    // Empty children array
        parents: parentId ? [parentId] : [], // Add parent if exists
        siblings: []                     // Empty siblings array
    };
    people.push(person1);  // Add person to people array

    let person2 = null;
    if (person2Name) {   // If spouse exists
        // Create spouse person
        person2 = {
            id: idCounter.value++,
            name: person2Name,
            gender: "Unknown",
            generation: 0,
            spouse: person1.id,  // Link spouse
            children: [],
            parents: parentId ? [parentId] : [],
            siblings: []
        };
        person1.spouse = person2.id;  // Link first person to spouse
        people.push(person2);   // Add spouse to array
    }

    // Recursively process children
    node.children.forEach(child => {
        const beforeCount = people.length;          // Track array length before recursion
        convertTree(child, person1.id, people, idCounter); // Recursive call
        const newChildren = people.slice(beforeCount);    // Get newly added children

        // Link children to both parents if spouse exists
        newChildren.forEach(c => {
            if (!person1.children.includes(c.id)) person1.children.push(c.id);
            if (person2 && !person2.children.includes(c.id)) person2.children.push(c.id);
        });
    });

    return people; // Return flattened array
}

// Family tree hierarchical structure
const familyTree = {   // Hierarchical JSON tree of family
    name: "Lakshmi Kantham & Subba Rao",
    children: [
        {
            name: "Manikamba & Jogi Raju",
            children: [
                {
                    name: "Gayatri & Harinadh",
                    children: [
                        {
                            name: "Harsha & Priyanka",
                            children: [
                                { name: "Aradhya", children: [] },
                                { name: "Ashish", children: [] },
                            ]
                        },
                        {
                            name: "Sirisha & Lohit",
                            children: [
                                { name: "Anaga", children: [] },
                                { name: "Vibhu", children: [] },
                            ]
                        }
                    ]
                },
                {
                    name: "Subbarao & Sridevi",
                    children: [
                        {
                            name: "Sneha & Naren",
                            children: [
                                { name: "Ishwak", children: [] },
                                { name: "Ishanwi", children: [] },
                            ]
                        },
                        { name: "Sreya & Vasu", children: [] },
                        {
                            name: "Sravya & Karthik", children: [
                                { name: "Srikruthi", children: [] },
                            ]
                        },
                    ]
                },
                {
                    name: "Ravana & Satyanarayana",
                    children: [
                        {
                            name: "Ashwin & Deepika", children: [
                                { name: "Sanvika", children: [] },
                                { name: "Ruthvika", children: [] },
                            ]
                        },
                        {
                            name: "Pallavi & Phanish", children: [
                                { name: "Akshara", children: [] },
                            ]
                        },
                    ]
                },
                {
                    name: "Adi Lakshmi & Subbarao",
                    children: [
                        {
                            name: "Sandeep & Mrudula", children: [
                                { name: "Advik Viaansh", children: [] },
                                { name: "Rudra Ayaansh", children: [] },
                            ]
                        },
                    ]
                },
            ]
        },
        {
            name: "Satyavathi & Brahmaji Rao",
            children: [
                {
                    name: "Rama Lakshmi & Basava Raju",
                    children: [
                        { name: "Anvesh", children: [] },
                        { name: "Anusha", children: [] },
                    ]
                },
                {
                    name: "Ganeswara Rao & Mallika",
                    children: [
                        { name: "Adarsh", children: [] },
                        { name: "Amrusha", children: [] },
                    ]
                },
            ]
        },
        {
            name: "Murali Krishna & Varalakshmi",
            children: [
                {
                    name: "Venkat Subba Rao & Kalyani",
                    children: [
                        { name: "Harshini", children: [] },
                    ]
                },
                {
                    name: "Naga Lakshmi & Vijay",
                    children: [
                        { name: "Karthik", children: [] },
                    ]
                },
                {
                    name: "Prasad & Anupama",
                    children: [
                        { name: "Anshu", children: [] },
                        { name: "Aishani", children: [] },
                    ]
                },
            ]
        },
        {
            name: "Rajeswara Rao & Subbalakshmi",
            children: [
                {
                    name: "Kanthi & Ravi",
                    children: [
                        { name: "Muktha", children: [] },
                        { name: "Renuka", children: [] },
                        { name: "Padmavathi", children: [] },
                    ]
                },
                {
                    name: "Jyothi & Kishore",
                    children: [
                        { name: "Kritwik", children: [] },
                        { name: "Ridhi Pragya", children: [] },
                    ]
                },
            ]
        }
    ]
};

// Build demoTree in flat format using convertTree function
const demoTree = convertTree(familyTree);


let people = []; // Array to store all person objects
let personId = 0; // Unique ID counter for new members

// DOM elements
const treeContainer = document.getElementById("treeContainer"); // Container to render tree
const relatedSelect = document.getElementById("relatedTo");      // Dropdown for relationships
const profileNameSpan = document.getElementById("profileName");  // Display selected profile name
const backToProfilesBtn = document.getElementById("backToProfiles"); // Button to go back
const exportImageBtn = document.getElementById("exportImage");       // Button to export tree
const deletePersonBtn = document.getElementById("deletePerson");     // Button to delete member

profileNameSpan.textContent = "Family Tree"; // Just a static label since no profiles

// Get selected profile from sessionStorage
const selectedProfile = sessionStorage.getItem('selectedProfile');

if (!selectedProfile) {   // If no profile selected, redirect
    alert("No profile selected. Redirecting...");
    window.location.href = "index.html";
} else {
    profileNameSpan.textContent = selectedProfile;  // Display selected profile name
}

// Load profile data from localStorage or show demo tree
function loadProfileData() {
    const profiles = JSON.parse(localStorage.getItem('familyProfiles') || '{}');
    const profileData = profiles[selectedProfile];

    if (profileData && profileData.people && profileData.people.length > 0) {
        people = profileData.people;
        personId = Math.max(...people.map(p => p.id), 0) || 0; // Set next ID
    } else {
        // Show demo tree if nothing exists
        people = JSON.parse(JSON.stringify(demoTree));
        personId = Math.max(...people.map(p => p.id), 0) || 0;
        saveProfileData(); //save demo tree
        alert("Welcome! You are viewing a demo family tree. You can modify it or create your own.");
    }

    updateDropdown(); //update select options
    displayPeople(); //render tree

    // Automatic Shepherd tour for first-time users
    const tourShownKey = `tourShown_${selectedProfile}`;
    if (!localStorage.getItem(tourShownKey)) {
        setTimeout(() => {
            tour.start();  //start tour
            localStorage.setItem(tourShownKey, "true"); // mark tour as completed
        }, 500);
    }
}


// Save current tree data to localStorage under selected profile
function saveProfileData() {
    const profiles = JSON.parse(localStorage.getItem('familyProfiles') || '{}');
    profiles[selectedProfile] = {
        people: people, //store peoplel array
        relationships: "auto-tracked via parents/children/spouse"
    };
    localStorage.setItem('familyProfiles', JSON.stringify(profiles));
}

// Helper function to safely push ID into array if not already included
function safePush(arr, id) {
    if (!arr.includes(id)) arr.push(id);
}

// Add Person event listner
document.getElementById("addPerson").addEventListener("click", function () {
    const name = document.getElementById("name").value.trim(); //get name input
    const gender = document.getElementById("gender").value; //get gender input
    const relation = document.getElementById("relationship").value; //relation type
    const relatedTo = relatedSelect.value; //related person ID

    if (!name) return alert("Enter a name"); //validation

    const existingPerson = people.find(p => p.name === name); //check for duplicates
    if (existingPerson) {
        alert(`Person "${name}" already exists.`);
        return;
    }

    const newPerson = {
        id: ++personId,
        name,
        gender,
        generation: 0,
        spouse: null,
        children: [],
        parents: [],
        siblings: []
    };

    if (relation === "root" || people.length === 0) { //if root member
        newPerson.generation = 0;
    } else {
        const relPerson = people.find(p => p.id == relatedTo); //find relareted person
        if (!relPerson && relation !== "spouse") return alert("Select a valid related person");

        switch (relation) {
            case "child":
                newPerson.generation = relPerson.generation + 1;
                safePush(relPerson.children, newPerson.id); // Add child to parent
                safePush(newPerson.parents, relPerson.id); // Add parent to child

                if (relPerson.spouse) { // If parent has spouse
                    const sp = people.find(p => p.id === relPerson.spouse);
                    if (sp) {
                        safePush(sp.children, newPerson.id);
                        safePush(newPerson.parents, sp.id);
                    }
                }
                break;

            case "parent":
                newPerson.generation = relPerson.generation - 1;
                safePush(relPerson.parents, newPerson.id);
                safePush(newPerson.children, relPerson.id);

                if (relPerson.parents.length > 0) {
                    const existingParentId = relPerson.parents[0];
                    const existingParent = people.find(p => p.id === existingParentId);

                    if (existingParent && !existingParent.spouse && !newPerson.spouse) {
                        newPerson.spouse = existingParent.id;  // Auto-assign spouse
                        existingParent.spouse = newPerson.id;
                    }
                }

                relPerson.siblings.forEach(sid => {
                    const sib = people.find(p => p.id === sid);
                    if (sib) {
                        safePush(sib.parents, newPerson.id);
                        safePush(newPerson.children, sib.id);
                    }
                });
                break;

            case "sibling":
                newPerson.generation = relPerson.generation;
                safePush(relPerson.siblings, newPerson.id);
                safePush(newPerson.siblings, relPerson.id);

                relPerson.parents.forEach(pid => {
                    const parentObj = people.find(p => p.id === pid);
                    if (parentObj) {
                        safePush(parentObj.children, newPerson.id);
                        safePush(newPerson.parents, parentObj.id);
                    }
                });
                break;

            case "spouse":
                if (relatedTo === "") {
                    alert("Please select a person you married to.");
                    return;
                }
                if (relPerson.spouse) {
                    const currentSpouse = people.find(p => p.id === relPerson.spouse);
                    alert(`${relPerson.name} is already married to ${currentSpouse?.name || 'someone'}.`);
                    return;
                }

                newPerson.generation = relPerson.generation;

                if (!newPerson.spouse && !relPerson.spouse) {  // Assign spouses mutually
                    newPerson.spouse = relPerson.id;
                    relPerson.spouse = newPerson.id;
                }

                relPerson.children.forEach(childId => {
                    safePush(newPerson.children, childId);
                    const child = people.find(p => p.id === childId);
                    if (child) safePush(child.parents, newPerson.id);
                });
                break;
        }
    }

    people.push(newPerson);  // Add new person to array
    updateDropdown();  // Update select options
    displayPeople();  // Refresh tree display
    saveProfileData();  // Save changes
    alert(`Added: ${name}`);
    console.log("Current people:", people);
});

// Build DOM node for tree recursively
function buildTreeNode(person, rendered = new Set()) {
    if (rendered.has(person.id)) return null; // Skip if already rendered
    if (person.spouse && rendered.has(person.spouse)) return null; // Skip spouse if already rendered

    const li = document.createElement('li');  // List item for person
    const box = document.createElement('div');
    box.className = 'person-box';

    // Show person + spouse together
    if (person.spouse) {
        const spouse = people.find(p => p.id === person.spouse);
        if (spouse) {
            box.textContent = `${person.name} & ${spouse.name}`;
            rendered.add(spouse.id); // Mark spouse as rendered
        } else {
            box.textContent = person.name;
        }
    } else {
        box.textContent = person.name;
    }

    li.appendChild(box);

    // Render children recursively
    if (person.children && person.children.length > 0) {
        const ul = document.createElement('ul');
        ul.className = 'tree';
        person.children.forEach(childId => {
            const child = people.find(p => p.id === childId);
            if (child) {
                const childNode = buildTreeNode(child, rendered);
                if (childNode) ul.appendChild(childNode);
            }
        });
        li.appendChild(ul)
    }

    rendered.add(person.id);
    return li;
}

// Display family tree on screen
function displayPeople() {
    treeContainer.innerHTML = ''; // Clear previous tree
    const ul = document.createElement('ul');
    ul.className = 'tree';

    const rendered = new Set();  // Track already rendered nodes

    const roots = people.filter(p => p.parents.length === 0); // Find root members

    roots.forEach(root => {
        if (rendered.has(root.id) || (root.spouse && rendered.has(root.spouse))) {
            return; // Skip if already rendered
        }

        const node = buildTreeNode(root, rendered);
        if (node) ul.appendChild(node);

        rendered.add(root.id);
        if (root.spouse) rendered.add(root.spouse);
    });

    treeContainer.appendChild(ul); // Append tree to container
}

// Update dropdown options for selecting related person
function updateDropdown() {
    relatedSelect.innerHTML = '<option value="">-- Select Person --</option>';
    people.forEach(p => {
        const option = document.createElement("option");
        option.value = p.id;
        option.textContent = `${p.name}`;
        relatedSelect.appendChild(option);
    });
}

// Delete person button event
deletePersonBtn.addEventListener("click", () => {
    const selectedId = relatedSelect.value;
    if (!selectedId) {
        alert("Please select a person to delete.");
        return;
    }

    const person = people.find(p => p.id == selectedId);
    if (!person) return;

    const name = person.name;

    if (!confirm(`Are you sure you want to delete "${name}"?`)) {
        return;
    }

    people = people.filter(p => p.id != selectedId); // Remove person

    // Remove references from other members
    people.forEach(p => {
        p.children = p.children.filter(cid => cid != selectedId);
        p.parents = p.parents.filter(pid => pid != selectedId);
        p.siblings = p.siblings.filter(sid => sid != selectedId);
        if (p.spouse == selectedId) {
            p.spouse = null;
        }
    });

    updateDropdown();
    displayPeople();
    saveProfileData();
    alert(`"${name}" has been deleted.`);
});

// Export tree as image
exportImageBtn.addEventListener("click", () => {
    domtoimage.toPng(treeContainer)
        .then(function (dataUrl) {
            const link = document.createElement("a");
            link.download = "family-tree.png";
            link.href = dataUrl;
            link.click();
        })
        .catch(function (error) {
            console.error("Error exporting:", error);
        });
});

// Back button functionality placeholder
backToProfilesBtn.addEventListener("click", function () {
    alert("Returning back to the Profiles page...");
});

// Shepherd tour setup
const tour = new Shepherd.Tour({
    useModalOverlay: true,
    defaultStepOptions: { scrollTo: true }
});

// Define steps for the tour
tour.addStep({
    title: 'Add Person',
    text: 'Click here to add a new family member to the tree.',
    attachTo: { element: '#addPerson', on: 'bottom' },
    buttons: [{ text: 'Next', action: tour.next }]
});

tour.addStep({
    title: 'Delete Person',
    text: 'To delete a person, first select them from the "Select Person" dropdown above, then click this "Delete Person" button to remove them from the tree.',
    attachTo: { element: '#deletePerson', on: 'bottom' },
    buttons: [
        { text: 'Back', action: tour.back },
        { text: 'Next', action: tour.next }
    ]
});

tour.addStep({
    title: 'Export Tree',
    text: 'Click here to save your family tree as an image.',
    attachTo: { element: '#exportImage', on: 'bottom' },
    buttons: [
        { text: 'Back', action: tour.back },
        { text: 'Next', action: tour.next }
    ]
});

tour.addStep({
    title: 'Family Tree Layout',
    text: 'View your family tree. Add or remove members using the buttons above.',
    attachTo: { element: '#treeContainer', on: 'top' },
    buttons: [
        { text: 'Back', action: tour.back },
        { text: 'Done', action: tour.complete }
    ]
});

// Manual tour start button
document.getElementById("startTour").addEventListener("click", () => {
    tour.start();
});

loadProfileData(); // Load profile data on page load