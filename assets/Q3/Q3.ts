/*
请仔细观察根目录中提供的知名消除游戏 Candy Crush 录屏中，选关界面对话框 Play 按钮的动画效果，请复刻这一效果，使用代码实现或者 Animation 均可，动画包括：
- 按钮出现
- 按钮按下
- 按钮弹起
*/

const { ccclass, property } = cc._decorator;

@ccclass
export default class Q3 extends cc.Component {
    @property(cc.Node)
    private playNode: cc.Node = null;
    tween: cc.Tween = null;;
 
    private onPlayBtnClick() {
        this.tween && this.tween.stop();
        this.shake(this.playNode, 0.8);
        this.scheduleOnce(() => {
            this.doScale()
        }, 1)
    }
    private onShowBtnClick(scale) {
        this.tween && this.tween.stop();
        this.playNode.scale = 0
        this.shake(this.playNode, 1);
        this.scheduleOnce(() => {
            this.doScale()
        }, 1)
    }
    private shake(node, scale) {
        const time = 0.06
        const baseS = scale;
        cc.tween(this.playNode).
            to(0.05, { angle: -1 })
            .to(0.05, { angle: 0 })
            .to(0.05, { angle: 1 })
            .to(0.05, { angle: 0 })
            .union().repeat(2).start();
        cc.tween(node).delay(0.1)
            .parallel(
                cc.tween().to(time, { scaleX: baseS * 1.2 }),
                cc.tween().to(time, { scaleY: baseS * 0.9 })
            )
            .parallel(
                cc.tween().to(time, { scaleX: baseS * 0.95 }),
                cc.tween().to(time, { scaleY: baseS * 1.1 })
            )
            .parallel(
                cc.tween().to(time, { scaleX: baseS * 1.1 }),
                cc.tween().to(time, { scaleY: baseS * 0.95 })
            ).parallel(
                cc.tween().to(time / 2, { scaleX: baseS * 1.05 }),
                cc.tween().to(time / 2, { scaleY: baseS * 0.95 })
            )
            .parallel(
                cc.tween().to(time / 3, { scaleX: baseS * 1.02 }),
                cc.tween().to(time / 3, { scaleY: baseS * 0.98 })
            )
            .parallel(
                cc.tween().to(time / 2, { scaleX: baseS * 1 }),
                cc.tween().to(time / 2, { scaleY: baseS * 1 })
            )
            .start()
    }
    private doScale() {
        const time = 0.35
        const baseS = 1;
        this.tween = cc.tween(this.playNode)
            .parallel(
                cc.tween().by(time, { scaleX: 0.02 }),
                cc.tween().by(time, { scaleY: -0.02 })
            ).parallel(
                cc.tween().by(time, { scaleX: -0.02 }),
                cc.tween().by(time, { scaleY: 0.02 })
            )
            .union()
            .call(() => {
                this.doScale();
            })
            .start();
    }
}
