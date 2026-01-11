import { ICallController } from "../funcionalidade/iCallController";
import { ICallUI } from "./iCallUI";
import { formatarMensagem } from "./FuncaoMensagem";


/**
 * Interface de usuário textual (prompt/alert) para interação com o sistema de chamados.
 * Permite abrir chamados, listar e marcar como concluídos via menu simples.
 */
export class TextCallUI implements ICallUI {

    callController: ICallController;

    /**
     * Inicializa a UI com um controlador de chamados.
     * @param callController instância responsável pelas regras de negócio
     */
    constructor(callController: ICallController) {
        this.callController = callController;
    }

    /**
     * Inicia o loop de interação com o usuário via prompt.
     * Opções: 1) Cadastrar, 2) Listar, 3) Marcar como concluído, 0) Sair.
     * Observação: As opções de listagem e marcação podem ser expandidas pelos alunos.
     */
    start(): void {
        let op = 1;
        while (op != 4) {
            op = Number(prompt('Escolha uma opção\n1- Cadastrar\n2- Listar\n3- Marcar como concluido\n4- Sair'));
            switch (op) {
                case 1:
                    let nome = prompt('Digite seu nome');
                    let descricao = prompt('Digite a descrição do problema');

                    if (!nome || !descricao) {
                        alert('Prencha todos os campos');
                    } else {
                        let deuCerto: boolean = this.callController.abrirChamado(nome, descricao);
                        if (deuCerto) {
                            alert('Chamado cadastrado');
                        } else {
                            alert('Não foi possível cadastrar o chamado');
                        }
                    }
                    break;
                case 2:
                    /**
                     * Novo codigo emplementado
                     */
                    let exibir = this.callController.listarChamado();
                    alert(formatarMensagem(exibir));
                    break;
                case 3:
                    /**
                   * Novo codigo emplementado
                   */
                    let status = prompt('Menu\n Digite identicação da lista');

                    if (!status) {
                        alert('ERRO! Prencha o campo com a identicação');
                    } else {

                        let verifica = Number(status);

                        if (isNaN(verifica)) {
                            alert('ERRO! Digite apenas números');
                        } else {

                            let chamados = this.callController.listarChamado();
                            let chamado = chamados.find(c => c.id === verifica && c.status == false);

                            if (!chamado) {
                                alert('Chamado inexistente ou ja foi atendido');
                            } else {
                                const certo = this.callController.marcarComoAtendido(chamado);
                                alert(certo ? 'Chamado concluído' : 'Erro ao concluir chamado');
                            }
                        }
                    }
                    break;
                case 4:
                    alert('Saindo...');
                    break;
                default:
                    alert('Opcao Inválida');
            }
        }
    }

}
