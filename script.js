document.addEventListener('DOMContentLoaded', () => {
    const teams = [
        { name: 'Mercedes-AMG Petronas', symbol: 'MER', price: 150.00, shares: 0 },
        { name: 'Oracle Red Bull Racing', symbol: 'RBR', price: 180.00, shares: 0 },
        { name: 'Scuderia Ferrari', symbol: 'FER', price: 160.00, shares: 0 },
        { name: 'McLaren Formula 1 Team', symbol: 'MCL', price: 140.00, shares: 0 },
        { name: 'Aston Martin Aramco Cognizant', symbol: 'AST', price: 130.00, shares: 0 },
        { name: 'BWT Alpine F1 Team', symbol: 'ALP', price: 120.00, shares: 0 },
        { name: 'Williams Racing', symbol: 'WIL', price: 110.00, shares: 0 },
        { name: 'Visa Cash App RB Formula One Team', symbol: 'VCA', price: 100.00, shares: 0 },
        { name: 'Stake F1 Team Kick Sauber', symbol: 'SAU', price: 90.00, shares: 0 },
        { name: 'MoneyGram Haas F1 Team', symbol: 'HAA', price: 80.00, shares: 0 },
    ];

    let cash = 10000;

    const cashElement = document.getElementById('cash');
    const myStocksElement = document.getElementById('my-stocks');
    const stockListElement = document.getElementById('stock-list');

    function render() {
        cashElement.textContent = `$${cash.toFixed(2)}`;

        myStocksElement.innerHTML = '';
        teams.forEach(team => {
            if (team.shares > 0) {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span>${team.name} (${team.symbol}): ${team.shares} shares</span>
                    <button onclick="sell('${team.symbol}')">Sell</button>
                `;
                myStocksElement.appendChild(li);
            }
        });

        stockListElement.innerHTML = '';
        teams.forEach(team => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${team.name} (${team.symbol}): $${team.price.toFixed(2)}</span>
                <button onclick="buy('${team.symbol}')">Buy</button>
            `;
            stockListElement.appendChild(li);
        });
    }

    window.buy = function(symbol) {
        const team = teams.find(t => t.symbol === symbol);
        if (cash >= team.price) {
            cash -= team.price;
            team.shares++;
            render();
        } else {
            alert('Not enough cash!');
        }
    }

    window.sell = function(symbol) {
        const team = teams.find(t => t.symbol === symbol);
        if (team.shares > 0) {
            cash += team.price;
            team.shares--;
            render();
        } else {
            alert('No shares to sell!');
        }
    }

    function updatePrices() {
        teams.forEach(team => {
            const change = (Math.random() - 0.5) * 10;
            team.price += change;
            if (team.price < 10) {
                team.price = 10;
            }
        });
        render();
    }

    setInterval(updatePrices, 3000);

    render();
});