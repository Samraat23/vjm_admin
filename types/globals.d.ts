type BaseState<T> = {
    loading: Boolean | null,
    error: any,
    data?: T
}

type PaginationState<T> = BaseState<T> & {
    pagination: {
        page: number,
        pageSize: number,
        totalCount: number,
    }
}

type BaseModel = {
    status?: boolean;
    _id?: string;
    createdAt?: string;
    updatedAt?: string;
}