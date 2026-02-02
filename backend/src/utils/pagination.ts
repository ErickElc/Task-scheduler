// Pagination defaults
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

export interface PaginationParams {
    page?: number;
    limit?: number;
    skip?: number;
    isPaginated: boolean;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

/**
 * Parse pagination params from query string
 * If no page/limit provided, returns isPaginated: false (no pagination)
 */
export const parsePagination = (query: any): PaginationParams => {
    const hasPage = query.page !== undefined;
    const hasLimit = query.limit !== undefined;

    // If no pagination params, return all results
    if (!hasPage && !hasLimit) {
        return { isPaginated: false };
    }

    const page = Math.max(1, parseInt(query.page) || 1);
    const limit = Math.min(MAX_LIMIT, Math.max(1, parseInt(query.limit) || DEFAULT_LIMIT));
    const skip = (page - 1) * limit;

    return { page, limit, skip, isPaginated: true };
};

/**
 * Build pagination meta for response
 */
export const buildPaginationMeta = (
    total: number,
    page: number,
    limit: number
): PaginationMeta => ({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
});
