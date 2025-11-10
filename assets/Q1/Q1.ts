// 界面上有三个输入框，分别对应 X,Y,Z 的值，请实现 {@link Q1.onGenerateBtnClick} 函数，生成一个 10 × 10 的可控随机矩阵，并显示到界面上，矩阵要求如下：
// 1. {@link COLORS} 中预定义了 5 种颜色
// 2. 每个点可选 5 种颜色中的 1 种
// 3. 按照从左到右，从上到下的顺序，依次为每个点生成颜色，(0, 0)为左上⻆点，(9, 9)为右下⻆点，(0, 9)为右上⻆点
// 4. 点(0, 0)随机在 5 种颜色中选取
// 5. 其他各点的颜色计算规则如下，设目标点坐标为(m, n）：
//     a. (m, n - 1)所属颜色的概率为基准概率加 X%
//     b. (m - 1, n)所属颜色的概率为基准概率加 Y%
//     c. 如果(m, n - 1)和(m - 1, n)同色，则该颜色的概率为基准概率加 Z%
//     d. 其他颜色平分剩下的概率
// */是这个题目结合我写的修改一下
export class GriData {
    colorIndex: number = null;
    grid: cc.Node = null;
}

const { ccclass, property } = cc._decorator;

const COLORS = [
    cc.Color.RED,
    cc.Color.GREEN,
    cc.Color.BLUE,
    cc.Color.YELLOW,
    cc.Color.ORANGE,
];

@ccclass
export default class Q1 extends cc.Component {
    @property(cc.EditBox)
    private xEditBox: cc.EditBox = null;

    @property(cc.EditBox)
    private yEditBox: cc.EditBox = null;

    @property(cc.EditBox)
    private zEditBox: cc.EditBox = null;

    @property(cc.Node)
    private gridParNode: cc.Node = null;
    @property(cc.Button)
    private gridBtn: cc.Node = null;
    @property(cc.Prefab)
    private gridItemPrefab: cc.Prefab = null;
    private gridItems: GriData[][]=[];
   
    public onGenerateBtnClick() {
        if (isNaN(Number(this.zEditBox.string)) || isNaN(Number(this.xEditBox.string)) ||
            isNaN(Number(this.yEditBox.string)) || !this.xEditBox.string || !this.yEditBox.string || !this.zEditBox.string) 
            return;
        
        const X = this.getInputValue(this.xEditBox);
        const Y = this.getInputValue(this.yEditBox);
        const Z = this.getInputValue(this.zEditBox);
       !this.gridItems.length&&(this.createGrid(10, 10, X, Y, Z));
        this.setColor(X, Y, Z);
    }

    private getInputValue(editBox: cc.EditBox): number {
        return parseInt(editBox.string || editBox.placeholder) / 100;
    }

    private createGrid(rows: number, cols: number, X: number, Y: number, Z: number) {
        const itemWidth = this.gridItemPrefab.data.width;
        const itemHeight = this.gridItemPrefab.data.height;
        const xOffset = itemWidth + 10;
        const yOffset = itemHeight + 10;
        for (let row = 0; row < rows; row++) {
            const rowItems: GriData[] = [];
            for (let col = 0; col < cols; col++) {
                const gridItem = cc.instantiate(this.gridItemPrefab);
                const posX = -this.gridParNode.width / 2 + (col + 0.5) * xOffset;
                const posY = this.gridParNode.height / 2  - (row + 0.5) * yOffset;
                this.gridParNode.addChild(gridItem);
                gridItem.setPosition(posX, posY);
                const gridData = new GriData();
                gridData.grid = gridItem;
                rowItems.push(gridData);
            }
            this.gridItems.push(rowItems);
        }
       
    }
    private setColor( X: number, Y: number, Z: number) {
        const baseProbability = 0.2; // 基准概率 20%
        const colorCount = COLORS.length;
        this.gridItems[0][0].colorIndex = this.getRandomInt(0, colorCount - 1);
        this.gridItems[0][0].grid.color = COLORS[this.gridItems[0][0].colorIndex];
        for (let i = 0; i < this.gridItems.length; i++) {
            for (let j = 0; j < this.gridItems[i].length; j++) {
                if (i === 0 && j === 0) continue;
                const probabilities = this.calculateProbabilities(this.gridItems, i, j, baseProbability, X, Y, Z);
                const colorIndex = this.selectColorByProbability(probabilities);
                this.gridItems[i][j].colorIndex = colorIndex;
                this.gridItems[i][j].grid.color = COLORS[colorIndex];
            }
        }
    }

    private calculateProbabilities(gridItems: GriData[][], i: number, j: number, baseProbability: number, X: number, Y: number, Z: number): number[] {
        const colorCount = COLORS.length;
        const probabilities = new Array(colorCount).fill(baseProbability);
        const leftColorIndex = j > 0 ? gridItems[i][j - 1].colorIndex : -1;
        const topColorIndex = i > 0 ? gridItems[i - 1][j].colorIndex : -1;
        this.applyColorInfluences(probabilities, leftColorIndex, topColorIndex, X, Y, Z);
        return this.normalizeProbabilities(probabilities);
    }

    private applyColorInfluences(probabilities: number[], leftColorIndex: number, topColorIndex: number, X: number, Y: number, Z: number) {
        const baseProbability = 0.2;
        if (leftColorIndex !== -1 && topColorIndex !== -1) {
            if (leftColorIndex === topColorIndex) {
                probabilities[leftColorIndex] = baseProbability + Z;
            } else {
                probabilities[leftColorIndex] = baseProbability + X;
                probabilities[topColorIndex] = baseProbability + Y;
            }
        } else if (leftColorIndex !== -1) {
            probabilities[leftColorIndex] = baseProbability + X;
        } else if (topColorIndex !== -1) {
            probabilities[topColorIndex] = baseProbability + Y;
        }
    }

    private normalizeProbabilities(probabilities: number[]): number[] {
        const sum = probabilities.reduce((a, b) => a + b, 0);
        return sum === 0 ? probabilities.map(() => 1 / probabilities.length) : probabilities.map(p => p / sum);
    }

    private selectColorByProbability(probabilities: number[]): number {
        const random = Math.random();
        let cumulative = 0;
        for (let i = 0; i < probabilities.length; i++) {
            cumulative += probabilities[i];
            if (random < cumulative) {
                return i;
            }
        }
        return probabilities.length - 1;
    }
    private getRandomInt(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}