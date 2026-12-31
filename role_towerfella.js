var getGold = require('get_gold');
var returnGold = require('return_gold');
var cachedTarget = require('cached_target');

module.exports = {
    run: function(creep)
    {
        if (creep.memory.twerking)
        {
            // keep filling the same tower until it is full
            var return_loc = cachedTarget.get(creep, "targetId",
                (s) => s.structureType == STRUCTURE_TOWER && s.store.getFreeCapacity(RESOURCE_ENERGY) > 0,
                () => creep.pos.findClosestByPath(FIND_STRUCTURES, {
                    filter: (s) => s.structureType == STRUCTURE_TOWER && s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
                }));

            // no tower to fill (none built, or all full): act like an upgrader
            if (return_loc == null)
                return_loc = creep.room.controller;

            returnGold.run(creep, return_loc);
        } else
        {
            getGold.run(creep);
        }
    }
};
