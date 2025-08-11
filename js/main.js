document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');

    // Fetch the file structure
    fetch('files.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const nav = document.createElement('ul');
            sidebar.appendChild(nav);
            buildNav(data, nav);
        })
        .catch(error => {
            console.error('Error fetching file list:', error);
            sidebar.innerHTML = '<p>Error loading navigation.</p>';
        });

    function buildNav(data, parentElement) {
        for (const key in data) {
            if (data.hasOwnProperty(key)) {
                const value = data[key];
                const li = document.createElement('li');

                // Create a container for the item text to handle clicks
                const itemText = document.createElement('span');
                itemText.textContent = key.replace('.md', '');

                if (typeof value === 'object' && value !== null) {
                    // It's a directory
                    itemText.classList.add('directory');
                    li.appendChild(itemText);
                    const ul = document.createElement('ul');
                    ul.style.display = 'none'; // Initially hide sub-folders
                    li.appendChild(ul);
                    buildNav(value, ul);

                    itemText.addEventListener('click', () => {
                        const isVisible = ul.style.display === 'block';
                        ul.style.display = isVisible ? 'none' : 'block';
                    });
                } else {
                    // It's a file
                    const a = document.createElement('a');
                    a.href = '#'; // Use hash to prevent page reload
                    a.textContent = key.replace('.md', '');
                    a.dataset.filepath = value; // Store filepath in data attribute

                    a.addEventListener('click', (event) => {
                        event.preventDefault();
                        loadFileContent(a.dataset.filepath);
                    });
                    li.appendChild(a);
                }
                parentElement.appendChild(li);
            }
        }
    }

    function loadFileContent(filepath) {
        fetch(filepath)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(text => {
                content.innerHTML = `<pre>${text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>`;
            })
            .catch(error => {
                console.error('Error fetching file content:', error);
                content.innerHTML = `<p>Error loading content for ${filepath}.</p><p>${error.message}</p>`;
            });
    }
});
