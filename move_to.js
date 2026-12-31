// how many ticks a creep keeps following a path before calculating a new one
var REUSE_PATH = 20;

module.exports = {
    // moveTo with a long-lived path. A reused path does not notice a creep standing in the way,
    // so if we have not moved for 2 ticks (and were not just tired) throw the path away.
    run: function(creep, target)
    {
        var here = creep.pos.x + "," + creep.pos.y;
        if (creep.fatigue == 0 && creep.memory.lastPos == here)
            creep.memory.stuck = (creep.memory.stuck || 0) + 1;
        else
            creep.memory.stuck = 0;
        creep.memory.lastPos = here;

        if (creep.memory.stuck >= 2)
        {
            delete creep.memory._move;
            creep.memory.stuck = 0;
        }

        return creep.moveTo(target, {reusePath: REUSE_PATH});
    }
};
