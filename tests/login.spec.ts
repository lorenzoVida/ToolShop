import{test,expect} from "@playwright/test"

test("login sucessfull", async({page})=>{
    await page.goto("https://practicesoftwaretesting.com/")
    await expect(page).toHaveTitle(/Practice/);

    await page.getByTestId("nav-sign-in").click();
    await page.getByTestId("email").fill("customer2@practicesoftwaretesting.com");
    await page.getByTestId("password").fill("welcome01");
    await page.getByTestId("login-submit").click();

    await expect(page.getByTestId("page-title")).toContainText("My account");

    await page.getByTestId("nav-home").click();
    const primerProducto =  page.getByTestId("product-name");
    await expect(primerProducto.first()).not.toHaveText('');
    const primerTexto = await primerProducto.first().innerText();
    console.log(primerTexto)
    await page.getByTestId("sort"
        //ordenar por alfabetico
    ).selectOption({label:'Name (A - Z)'});
    
     const primerProductoAfter =  page.getByTestId("product-name");

     //obtiene los textos 
    await expect(primerProductoAfter.first()).not.toHaveText(primerTexto);
    const primerTextoAfter = await primerProductoAfter.first().innerText();
    console.log(primerTextoAfter);

    const NombreProductos = await primerProductoAfter.allTextContents();
    console.log(NombreProductos);
    //1.obtiene los textos de la pagina
    const todosTitulos = (await primerProductoAfter.allTextContents()).map(text => text.trim());
    //2. se crea un arreglo copia y se ordena alfabeticamente
    const copiaTitulosParaComparar = [...todosTitulos].sort((a,b)=> a.localeCompare(b));
    console.log("todosTitulos :"+ todosTitulos + "copiaTitulosParaComparar: "+copiaTitulosParaComparar);
    expect(todosTitulos).toEqual(copiaTitulosParaComparar);
});
