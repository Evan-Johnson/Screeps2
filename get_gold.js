var cachedTarget = require('cached_target');
var moveTo = require('move_to');

module.exports = {
    run: function(creep)
    {
        // stick with one source until it runs dry instead of searching every tick
        var gold = cachedTarget.get(creep, "sourceId",
            (source) => source.energy > 0,
            () => creep.pos.findClosestByPath(FIND_SOURCES_ACTIVE));

        if (gold && creep.harvest(gold) == ERR_NOT_IN_RANGE)
        {
            // source is walled in by other creeps: pick again next tick
            if (moveTo.run(creep, gold) == ERR_NO_PATH)
                delete creep.memory.sourceId;
        }

        if (creep.store[RESOURCE_ENERGY] == creep.store.getCapacity())
        {
            creep.memory.twerking = true;
            delete creep.memory.sourceId;
        }
    }
};
