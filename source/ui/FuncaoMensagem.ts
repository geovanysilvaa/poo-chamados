import { Chamado } from "../modelo/chamado";

function formatar(chamado: Chamado): string {
    return `ID: ${chamado.id} Solicitante: ${chamado.solicitante} Status: ${chamado.status ? 'Atendido' : 'Pendente'} Descrição: ${chamado.descricao}\n`;
}

export function formatarMensagem(chamados: Chamado[]): string {
    if (chamados.length === 0){
        return 'Lista vazia';
    } 
    return chamados.map(c => formatar(c)).join('\n...............\n');
}
