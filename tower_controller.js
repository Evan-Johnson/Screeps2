// only start repairing a structure once it drops below this fraction of its max hits
var REPAIR_BELOW = 0.8;
// how often (in ticks) an idle tower looks for something to repair
var REPAIR_SEARCH_INTERVAL = 10;

module.exports = {
    run: function(tower, spawn)
    {
        var hostiles = spawn.room.find(FIND_HOSTILE_CREEPS);
        if (hostiles[0] != undefined)
        {
            tower.attack(hostiles[0]);
            return;
        }

        if (!Memory.towerTargets)
            Memory.towerTargets = {};

        // keep repairing the same structure until it is back to full health
        var target = Memory.towerTargets[tower.id] ? Game.getObjectById(Memory.towerTargets[tower.id]) : null;
        if (target && target.hits >= target.hitsMax)
            target = null;

        if (!target)
        {
            delete Memory.towerTargets[tower.id];
            if (Game.time % REPAIR_SEARCH_INTERVAL != 0)
                return;

            // the most damaged structure that is worth repairing
            var repairs = spawn.room.find(FIND_STRUCTURES, {
                filter: object => (object.structureType != STRUCTURE_WALL) && (object.structureType != STRUCTURE_RAMPART) && object.hits < object.hitsMax * REPAIR_BELOW
            });
            for (var i = 0; i < repairs.length; i++)
            {
                if (!target || repairs[i].hits < target.hits)
                    target = repairs[i];
            }

            if (!target)
                return;
            Memory.towerTargets[tower.id] = target.id;
        }

        tower.repair(target);
    }
};
