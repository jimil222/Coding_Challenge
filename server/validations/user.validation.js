export const validateUser = (data) => {
  const { name, email, password, address } = data

  if (!name || name.length < 8 || name.length > 60) {
    throw new Error("Name must be between 8 and 60 characters")
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw new Error("Invalid email format")
  }

  const passwordRegex = /^(?=.*[A-Z])(?=.*[@$!%*?&]).{8,16}$/
  if (!passwordRegex.test(password)) {
    throw new Error(
      "Password must be 8-16 chars, include 1 uppercase and 1 special character"
    )
  }

  if (address && address.length > 400) {
    throw new Error("Address must be less than 400 characters")
  }
}