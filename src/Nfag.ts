import Base from "./Base";

export default class Nfag extends Base {

    public async status(): Promise<any>{
        return this.client.send("GET", "/nfag/status", []);
    }

    public async cria(payload: any): Promise<any>{
        return this.client.send("POST", "/nfag", payload);
    }

    public async consulta(payload: any): Promise<any>{
        const key = this.checkKey(payload)
        return this.client.send("GET", `/nfag/${key}`, []);
    }

    public async cancela(payload: any): Promise<any>{
        return this.client.send("POST", "/nfag/cancela", payload);
    }

    public async substitui(payload: any): Promise<any>{
        return this.client.send("POST", "/nfag/substitui", payload);
    }

    public async busca(payload: any): Promise<any>{
        return this.client.send("POST", "/nfag/busca", payload);
    }

    public async pdf(payload: any): Promise<any>{
        const key = this.checkKey(payload)
        return this.client.send("GET", `/nfag/pdf/${key}`, []);
    }

    public async preview(payload: any): Promise<any>{
        return this.client.send("POST", "/nfag/preview", payload);
    }

    public async backup(payload: any): Promise<any>{
        return this.client.send("POST", "/nfag/backup", payload);
    }

    public async importa(payload: any): Promise<any>{
        return this.client.send("POST", "/nfag/importa", payload);
    }

}