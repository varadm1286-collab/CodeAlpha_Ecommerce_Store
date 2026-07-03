import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    // Reference to the most recent order placed by the user
    lastPurchase: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const bcrypt = await import('bcrypt');
  const salt = await bcrypt.default.genSalt(10);
  this.password = await bcrypt.default.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidate) {
  const bcrypt = await import('bcrypt');
  return bcrypt.default.compare(candidate, this.password);
};

export default mongoose.model('User', userSchema);
