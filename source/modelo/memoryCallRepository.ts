import { Chamado } from "./chamado";
import { ICallRepository } from "./iCallRepository";

/**
 * Implementação de repositório em memória para a entidade Chamado.
 * Deve manter uma coleção interna (ex.: Array) para armazenar os registros durante a execução.
 * Observação: Esta classe está propositalmente incompleta para ser finalizada pelos alunos.
 */
export class MemoryCallRepository implements ICallRepository{
    private chamados: Chamado[] = [];
    private id:number = 1;
    /**
     * Cria e armazena um novo chamado na coleção em memória.
     * @param chamado instância a ser adicionada
     * @returns true se adicionado com sucesso, false caso contrário
     */
    criarNovoChamado(chamado: Chamado): boolean {
        /**
        * Novo codigo emplemtado
        */
       chamado.id = this.id;
       this.id = this.id + 1;

        this.chamados.push(chamado);
        return true;
    }
    /**
     * Atualiza um chamado existente na coleção em memória.
     * A identificação do registro pode ser feita por referência de objeto ou por chave definida pelos alunos.
     * @param chamado instância contendo os dados atualizados
     * @returns true se atualizado com sucesso, false caso contrário
     */
    atualizarChamado(chamado: Chamado): boolean {
        /**
        * Novo codigo emplementado
        */
        let existe = this.chamados.findIndex(i=> i.id == chamado.id);
        if(existe === -1){
            return false;
        }
        this.chamados[existe] = chamado;
        return true;
    }
    /**
     * Retorna todos os chamados armazenados atualmente na coleção em memória.
     * @returns lista de chamados
     */
    listarChamados(): Array<Chamado> {
         return [...this.chamados];
    }

}
