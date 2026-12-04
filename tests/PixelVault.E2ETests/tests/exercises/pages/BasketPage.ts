import { Page} from "@playwright/test";

export class BasketPage{

    private readonly page: Page;
    readonly numberOfBasketLines: Locator;
    readonly lineTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.numberOfBasketLines = page.getByTestId('basket-line');
    }
}