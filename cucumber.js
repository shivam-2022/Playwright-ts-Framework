module.exports={
    default:{
        require:['tests/step-definition/*.ts'],
        format:['progress'],
        paths: ['tests/features/*.feature'],
        requireModule:['ts-node/register'],
    },

};