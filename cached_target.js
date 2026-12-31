module.exports = {
    // Returns the target this creep remembered under memory[key] while it is still valid.
    // Only when it is gone or no longer valid do we pay for a new search.
    get: function(creep, key, isValid, search)
    {
        var target = creep.memory[key] ? Game.getObjectById(creep.memory[key]) : null;
        if (target && isValid(target))
            return target;

        target = search();
        if (target)
            creep.memory[key] = target.id;
        else
            delete creep.memory[key];

        return target;
    }
};
