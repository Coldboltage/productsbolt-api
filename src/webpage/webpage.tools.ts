import { Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import z from 'zod';
import { WebpageService } from './webpage.service';

@Injectable()
export class WebpageTools {
  constructor(private webpageService: WebpageService) {}

  // @Tool({
  //   name: 'webpage.findAll',
  //   description: 'Finds every webpage which has a shopProduct',
  //   // no inputs needed
  //   parameters: z.object({}),
  // })
  // async findWebpage() {
  //   return this.webpageService.findAll();
  // }
  @Tool({
    name: 'webpage.find-all-divided-by-products-stock-state',
    description:
      'Returns a JSON array where each item represents a product, including the product name and an array of its associated webpages.',
    parameters: z.object({
      state: z.coerce
        .boolean()
        .describe(
          'true to get only in-stock webpages, false to get only out-of-stock webpages',
        ),
    }),
  })
  async findAllWebpagesDividedByProductsStockStateSlim(params: {
    state: boolean;
  }) {
    const result =
      await this.webpageService.findAllWebpagesDividedByProductsStockStateSlim(
        params.state,
      );

    // This ensures pretty JSON instead of one-line escaped string
    return result;
  }

  @Tool({
    name: 'Find all webpages for specific product and instock state',
    description:
      'Returns a JSON array where each item represents the chosen product and state, including the product name and an array of its associated webpages.',
    parameters: z.object({
      state: z.coerce
        .boolean()
        .describe(
          'true to get only in-stock webpages, false to get only out-of-stock webpages',
        ),
      productId: z.coerce.string().describe('UUID of chosen product'),
    }),
  })
  async findAllWebpagesDividedByProductIdStockStateSlim(params: {
    state: boolean;
    productId: string;
  }) {
    const result =
      await this.webpageService.findAllWebpagesDividedByProductIdStockStateSlim(
        params.state,
        params.productId,
      );

    // This ensures pretty JSON instead of one-line escaped string
    return result;
  }

  @Tool({
    name: 'find_price_outliers_for_review_with_edition_match_true_in_stock',
    description:
      'Lists in-stock product pages where the edition matched, but the scraped price is outside ' +
      'the allowed threshold (too high or too low). These may be false positives, such as the wrong product, ' +
      'packaging or a bad price extraction, and should be reviewed.\n' +
      'Key fields:\n' +
      '- price / euroPrice: price scraped from the page (GBP / EUR)\n' +
      '- reason: why the page was judged a match\n' +
      "- shopProduct.name: the shop's listing name\n" +
      "- shopProduct.product.price: the product's original launch price, used as the threshold reference",
  })
  async findAllPriceMatchEditionMatchInStock() {
    return this.webpageService.findAllPriceMatchEditionMatch();
  }

  @Tool({
    name: 'find_price_outliers_for_review_with_edition_match_true',
    description:
      'Lists in-stock product pages where the edition matched, but the scraped price is outside ' +
      'the allowed threshold (too high or too low). These may be false positives, such as the wrong product, ' +
      'packaging or a bad price extraction, and should be reviewed.\n' +
      'Key fields:\n' +
      '- price / euroPrice: price scraped from the page (GBP / EUR)\n' +
      '- reason: why the page was judged a match\n' +
      "- shopProduct.name: the shop's listing name\n" +
      "- shopProduct.product.price: the product's original launch price, used as the threshold reference. The product may not be instock",
  })
  async findAllPriceMatchEditionMatch() {
    return this.webpageService.findAllPriceMatchEditionMatch();
  }

  @Tool({
    name: 'update_inspected_webpage',
    description:
      'Set a webpage to be inspected with true or false. Where a page has been inspected means it is the correct page for the product and thus can be set to true',
    parameters: z.object({
      state: z.coerce
        .boolean()
        .describe('true when page is the correct page for the product'),
      id: z.string().describe('UUID of webpage to inspect'),
    }),
  })
  async updateInspected(id: string, state: boolean) {
    return this.webpageService.updateInspected(id, state);
  }
}
