/* eslint-disable @typescript-eslint/no-unused-expressions */
import { DestroyRef, inject, Injectable } from '@angular/core';
import { ConfigService } from '../../../core/config.service';
import { WebSocketService } from '../../../core/websocket.service';
import { IServerCommand } from '../../../core/websocket.types';
import { filter, takeWhile } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MFE_EVENT_BUS } from '@mfe/contracts';
@Injectable()
export class TestingMngService {
  //Service to handle testing functionaly
  private readonly destroyRef = inject(DestroyRef)
  private readonly CONFIG = inject(ConfigService).ENV_CONFIG
  private readonly wssCore = inject(WebSocketService)
  private readonly eventBus = inject(MFE_EVENT_BUS)

  public sendMessageToServer(cmd: IServerCommand) {
    this.wssCore.connectionState === 'connected' ? this.wssCore.sendCommandToServer(cmd) : this.connectAndExecute(cmd);
  }
  private connectAndExecute(cmd: IServerCommand) {
    this.wssCore.connectServer(this.CONFIG.TEST_WS_ENDPOINT + '/manage_connection')
    this.wssCore.connectionState$.pipe(
      filter(status => status === 'connected'),
      takeWhile(status => status === 'connected',true),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(()=>{
      this.wssCore.sendCommandToServer(cmd);
      this.eventBus.emit({type:'SHOW_SNACK',payload: {
        message:'Connected. Command has been sent to server',
        buttonName: 'Okay',
        panelClass:'success-snackBar'
      }})
    })
  }
}