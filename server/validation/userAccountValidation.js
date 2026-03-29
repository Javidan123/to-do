import joi from '@hapi/joi'

const userAccountValidation = (body) => {
    const ownShema = joi.object({
        username: joi.string().min(3).max(10).required(),
        password: joi.string().min(6).max(20).required()
    })

    return ownShema.validate(body)
}

export default userAccountValidation