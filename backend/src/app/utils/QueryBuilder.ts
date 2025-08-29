import { Query } from "mongoose";
import { excludeField } from "../constants";

/**
 * Advanced query builder for Mongoose with filtering, searching, sorting,
 * field selection, pagination, and metadata capabilities
 *
 * @template T - The type of documents being queried
 *
 * @example
 * const queryBuilder = new QueryBuilder(User.find(), req.query)
 *   .filter()
 *   .search(['name', 'email'])
 *   .sort()
 *   .fields()
 *   .paginate();
 *
 * const results = await queryBuilder.build();
 * const meta = await queryBuilder.getMeta();
 */
export class QueryBuilder<T> {
  public modelQuery: Query<T[], T>;
  public readonly query: Record<string, string>;

  /**
   * Creates a new QueryBuilder instance
   * @param modelQuery - The base Mongoose query object
   * @param query - The query parameters from the request (typically req.query)
   */
  constructor(modelQuery: Query<T[], T>, query: Record<string, string>) {
    this.modelQuery = modelQuery;
    this.query = query;
  }

  /**
   * Applies filtering to the query, excluding reserved fields used for other operations
   * Removes fields like 'searchTerm', 'sort', 'fields', 'page', 'limit' from the filter
   * @returns The QueryBuilder instance for method chaining
   */
  filter(): this {
    const filter = { ...this.query };

    // Remove reserved fields that are used for other operations
    for (const field of excludeField) {
      // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
      delete filter[field];
    }

    this.modelQuery = this.modelQuery.find(filter);
    return this;
  }

  /**
   * Applies text search across multiple fields using regex
   * @param searchableField - Array of field names to search in
   * @returns The QueryBuilder instance for method chaining
   */
  search(searchableField: string[]): this {
    const searchTerm = this.query.searchTerm || "";

    if (searchTerm) {
      const searchQuery = {
        $or: searchableField.map((field) => ({
          [field]: { $regex: searchTerm, $options: "i" }, // Case-insensitive search
        })),
      };
      this.modelQuery = this.modelQuery.find(searchQuery);
    }

    return this;
  }

  /**
   * Applies sorting to the query results
   * Defaults to descending order by createdAt if no sort parameter is provided
   * @returns The QueryBuilder instance for method chaining
   */
  sort(): this {
    const sort = this.query.sort || "-createdAt"; // Default to newest first
    this.modelQuery = this.modelQuery.sort(sort);
    return this;
  }

  /**
   * Selects specific fields to include or exclude in the results
   * Uses Mongoose field projection syntax (space-separated field names)
   * @returns The QueryBuilder instance for method chaining
   */
  fields(): this {
    const fields = this.query.fields?.split(",").join(" ") || "";
    this.modelQuery = this.modelQuery.select(fields);
    return this;
  }

  /**
   * Applies pagination to the query results
   * Defaults to page 1 with 10 items per page if not specified
   * @returns The QueryBuilder instance for method chaining
   */
  paginate(): this {
    const page = Number(this.query.page) || 1;
    const limit = Number(this.query.limit) || 10;
    const skip = (page - 1) * limit;

    this.modelQuery = this.modelQuery.skip(skip).limit(limit);
    return this;
  }

  /**
   * Returns the built Mongoose query
   * @returns The final Mongoose query object ready for execution
   */
  build(): Query<T[], T> {
    return this.modelQuery;
  }

  /**
   * Calculates pagination metadata for the current query
   * @returns Object containing pagination information (page, limit, total documents, total pages)
   */
  async getMeta(): Promise<{
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  }> {
    // Create a copy of the current query without pagination for counting
    const countQuery = this.modelQuery.model.find(this.modelQuery.getFilter());

    // Apply the same filters and search conditions
    if (this.modelQuery.getOptions().sort) {
      countQuery.sort(this.modelQuery.getOptions().sort);
    }

    const totalDocuments = await countQuery.countDocuments();
    const page = Number(this.query.page) || 1;
    const limit = Number(this.query.limit) || 10;
    const totalPage = Math.ceil(totalDocuments / limit);

    return { page, limit, total: totalDocuments, totalPage };
  }
}
