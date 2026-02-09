import jwt from 'jsonwebtoken';


const generateToken = (user: any) => {
    const token = jwt.sign({
        id: user.id,
        name: user.name,
        email: user.email,
    }, `${process.env.JWT_SECRET}`);
    return token;
}

export default generateToken;