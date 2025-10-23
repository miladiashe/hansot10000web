let menu=[];

fetch('hansot_menu.csv')
    .then(response => response.text())
    .then(data => {
        console.log("CSV data fetched successfully.");
        console.log(data);
        parseMenuData(data);
        console.log("Parsed Menu Data:", menu);
    })
    .catch(error => {
        console.error("Error fetching CSV data:", error);
    });

function parseMenuData(data) {
    const rows = data.trim().split('\n');
    rows.shift(); // Remove header row
    rows.forEach(row => {
        const columns = row.split(',');
        const menuItem = {
            name: columns[0],
            price: parseInt(columns[1])
        };
        menu.push(menuItem);
    });
}


function getRandomMenu() {
    if(menu.length === 0) {
        console.error("Menu is empty. Cannot select a random item.");
        return "메뉴가 비어 있습니다.";
    }else{
        let max_money = 10000;
        let menu_list_sorted_by_price = menu.sort((a,b)=>b.price-a.price);
        let least_price = menu_list_sorted_by_price[menu_list_sorted_by_price.length - 1].price;

        let result = [];

        console.log(least_price);

        while(max_money>least_price){
            let affordable_items = menu_list_sorted_by_price.filter(item => item.price <= max_money);

            let random_index = Math.floor(Math.random() * affordable_items.length);

            let selected_item = affordable_items[random_index];

            result.push(selected_item);
            
            max_money -= selected_item.price;
        }

        return `${result.map(item => item.name).join(", ")}   총 가격: ${10000 - max_money}원`;
    }
}