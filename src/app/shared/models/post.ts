

export interface Ipost{
    userId: number;
    id: number;
    title: string;
    body: string;
}

export interface IRes<T>{
    msg : string;
    data : T
}