const tx = [
    ["Campus grocery", "Groceries", "Nov 02", 86],
    ["Transit pass", "Transport", "Nov 03", 72],
    ["Coffee shop", "Dining", "Nov 04", 9],
    ["Textbook store", "Education", "Nov 05", 64],
    ["Lunch spot", "Dining", "Nov 06", 18],
    ["Mobile plan", "Bills", "Nov 07", 48],
    ["Grocery market", "Groceries", "Nov 09", 112],
    ["Ride share", "Transport", "Nov 10", 21],
    ["Restaurant", "Dining", "Nov 11", 34],
    ["Streaming", "Bills", "Nov 12", 16],
    ["Pharmacy", "Other", "Nov 13", 27],
    ["Dinner", "Dining", "Nov 14", 44]
];


const limits = {
    Groceries: 350,
    Transport: 150,
    Dining: 250,
    Bills: 180,
    Education: 250,
    Other: 120
};


const sums = {};

tx.forEach(t => {
    sums[t[1]] = (sums[t[1]] || 0) + t[3];
});


const total = tx.reduce((a, t) => a + t[3], 0);

const money = n => "$" + n.toLocaleString("en-CA");


const colors = {
    Groceries: "#79a95c",
    Transport: "#7a9bb7",
    Dining: "#d79b58",
    Bills: "#9a8ac4",
    Education: "#4e9d91",
    Other: "#b4b8ae"
};


try {
    Object.assign(
        limits,
        JSON.parse(localStorage.getItem("ps-limits") || "{}")
    );
} catch { }


document.getElementById("spent").textContent = money(total);

document.getElementById("remain").textContent = money(1500 - total);


document.getElementById("tx").innerHTML = tx.map(t => `
    <tr>
        <td>${t[0]}</td>
        <td>${t[1]}</td>
        <td>${t[2]}</td>
        <td>${money(t[3])}</td>
    </tr>
`).join("");


function render() {

    document.getElementById("cats").innerHTML =
        Object.entries(sums)
            .sort((a, b) => b[1] - a[1])
            .map(([k, v]) => `
                <div class="barrow">
                    <span>
                        ${k}
                        <b>${money(v)}</b>
                    </span>

                    <div class="bar">
                        <i style="width:${v / total * 100}%; background:${colors[k]}"></i>
                    </div>
                </div>
            `).join("");


    document.getElementById("budgets").innerHTML =
        Object.entries(limits)
            .map(([k, v]) => `
                <label class="budget">
                    ${k}
                    <input
                        type="number"
                        min="0"
                        value="${v}"
                        data-cat="${k}"
                    >
                </label>
            `).join("");


    document.querySelectorAll("[data-cat]").forEach(e => {

        e.onchange = () => {

            limits[e.dataset.cat] = Math.max(0, +e.value || 0);

            localStorage.setItem(
                "ps-limits",
                JSON.stringify(limits)
            );

            renderInsight();
        };

    });


    renderInsight();
}


function renderInsight() {

    const d = sums.Dining;
    const l = limits.Dining;

    document.getElementById("insight").textContent =
        d > l
            ? `Dining is ${money(d - l)} above its sample budget.`
            : `Dining is ${money(l - d)} below its sample budget.`;
}


render();