import {test, expect} from '../src/fixtures/auth'
import ProductPage from '../src/pages/product';



test('get a list of products', async({authedPage, page}) => {
    const productPage = new ProductPage(page);
    await productPage.goto();
    await productPage.getProductList();

})

test('add a product and remove', async({authedPage, page}) => {
  const productPage = new ProductPage(page);
  await productPage.removeFirstItemFromCart()

})


test('add a product to cart', async({authedPage, page}) => {
  const productPage = new ProductPage(page);
  await productPage.addFirstItemToCart()


})

