```javascript
const team = [
    {
        "id": 1,
        "name": "חגית גיורא",
        "role": "מייסדת ומנכ\"ל משותף",
        "bio": "יועצת ארגונית בכירה (MA), מנחת קבוצות ומגשרת. מומחית בפיתוח ארגוני וליווי אישי של מנהלים.",
        "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 2,
        "name": "ניר בן סיני",
        "role": "מייסד ומנכ\"ל משותף",
        "bio": "קברניט באל-על עם מעל 30 שנות ניסיון בתעופה. מומחה בניהול סיכונים ומשאבי אנוש (CRM).",
        "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('team-grid');
    if (grid) {
        renderTeam(team, grid);
    }
});

function renderTeam(members, container) {
    container.innerHTML = ''; // Clear loading state

    if (!container) return; // Ensure container exists

    container.innerHTML = members.map(member => `
    < div class="team-card" >
            <div class="member-image">
                <img src="${member.image}" alt="${member.name}">
            </div>
            <div class="member-info">
                <h3>${member.name}</h3>
                <p class="role">${member.role}</p>
                <p class="bio">${member.bio}</p>
            </div>
        </div >
    `).join('');
}
```
