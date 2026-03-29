import joi from '@hapi/joi'

const userRegisterValidation = (body) => {
    const ownShema = joi.object({
        email: joi.string().email().required(),
        username: joi.string().min(3).max(10).required(),
        password: joi.string().min(6).max(20).required()
    })

    return ownShema.validate(body);
}

export default userRegisterValidation