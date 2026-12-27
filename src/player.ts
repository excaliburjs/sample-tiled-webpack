import * as ex from 'excalibur';
import { Resources } from './resources';
import { Config } from './config';

export class Player extends ex.Actor {
    constructor(pos: ex.Vector) {
        super({
            pos,
            width: 16,
            height: 16,
            collisionType: ex.CollisionType.Active
        })
    }

    onInitialize(engine: ex.Engine): void {
        const playerSpriteSheet = ex.SpriteSheet.fromImageSource({
            image: Resources.HeroSpriteSheetPng as ex.ImageSource,
            grid: {
                spriteWidth: 16,
                spriteHeight: 16,
                rows: 8,
                columns: 8
            }
        });

        // sprite sheet rows: 0 down, 1 left, 2 right, 3 up for idle; 4 down, 5 left, 6 right, 7 up for walk
        const animations: [string, number][] = [
            ['down-idle', 0], ['left-idle', 1], ['right-idle', 2], ['up-idle', 3],
            ['down-walk', 4], ['left-walk', 5], ['right-walk', 6], ['up-walk', 7]
        ];
        for (const [name, row] of animations) {
            const animation = new ex.Animation({
                frames: [0, 1, 2, 3].map((column) => ({
                    graphic: playerSpriteSheet.getSprite(column, row),
                    duration: Config.PlayerFrameSpeed
                }))
            });
            this.graphics.add(name, animation);
        }
    }

    onPreUpdate(engine: ex.Engine, elapsedMs: number): void {
        this.vel = ex.Vector.Zero;

        this.graphics.use('down-idle');
        if (engine.input.keyboard.isHeld(ex.Keys.ArrowRight)) {
            this.vel = ex.vec(Config.PlayerSpeed, 0);
            this.graphics.use('right-walk');
        }
        if (engine.input.keyboard.isHeld(ex.Keys.ArrowLeft)) {
            this.vel = ex.vec(-Config.PlayerSpeed, 0);
            this.graphics.use('left-walk');
        }
        if (engine.input.keyboard.isHeld(ex.Keys.ArrowUp)) {
            this.vel = ex.vec(0, -Config.PlayerSpeed);
            this.graphics.use('up-walk');
        }
        if (engine.input.keyboard.isHeld(ex.Keys.ArrowDown)) {
            this.vel = ex.vec(0, Config.PlayerSpeed);
            this.graphics.use('down-walk');
        }

    }
}