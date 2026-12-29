/* Heat Duel arenas: foundry, harbour, city, rig, plus grab and throw, twists and the last-hit replay. Made by build.sh from living-arenas/src; edit those. See living-arenas/PHYSICS.md */
(function () { var SCOPE = {}, module;
/* cannon-es 0.20.0, MIT licence, https://github.com/pmndrs/cannon-es */
var CANNON = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../ce/package/dist/cannon-es.js
  var cannon_es_exports = {};
  __export(cannon_es_exports, {
    AABB: () => AABB,
    ArrayCollisionMatrix: () => ArrayCollisionMatrix,
    BODY_SLEEP_STATES: () => BODY_SLEEP_STATES,
    BODY_TYPES: () => BODY_TYPES,
    Body: () => Body,
    Box: () => Box,
    Broadphase: () => Broadphase,
    COLLISION_TYPES: () => COLLISION_TYPES,
    ConeTwistConstraint: () => ConeTwistConstraint,
    Constraint: () => Constraint,
    ContactEquation: () => ContactEquation,
    ContactMaterial: () => ContactMaterial,
    ConvexPolyhedron: () => ConvexPolyhedron,
    Cylinder: () => Cylinder,
    DistanceConstraint: () => DistanceConstraint,
    Equation: () => Equation,
    EventTarget: () => EventTarget,
    FrictionEquation: () => FrictionEquation,
    GSSolver: () => GSSolver,
    GridBroadphase: () => GridBroadphase,
    Heightfield: () => Heightfield,
    HingeConstraint: () => HingeConstraint,
    JacobianElement: () => JacobianElement,
    LockConstraint: () => LockConstraint,
    Mat3: () => Mat3,
    Material: () => Material,
    NaiveBroadphase: () => NaiveBroadphase,
    Narrowphase: () => Narrowphase,
    ObjectCollisionMatrix: () => ObjectCollisionMatrix,
    Particle: () => Particle,
    Plane: () => Plane,
    PointToPointConstraint: () => PointToPointConstraint,
    Pool: () => Pool,
    Quaternion: () => Quaternion,
    RAY_MODES: () => RAY_MODES,
    Ray: () => Ray,
    RaycastResult: () => RaycastResult,
    RaycastVehicle: () => RaycastVehicle,
    RigidVehicle: () => RigidVehicle,
    RotationalEquation: () => RotationalEquation,
    RotationalMotorEquation: () => RotationalMotorEquation,
    SAPBroadphase: () => SAPBroadphase,
    SHAPE_TYPES: () => SHAPE_TYPES,
    SPHSystem: () => SPHSystem,
    Shape: () => Shape,
    Solver: () => Solver,
    Sphere: () => Sphere,
    SplitSolver: () => SplitSolver,
    Spring: () => Spring,
    Transform: () => Transform,
    Trimesh: () => Trimesh,
    Vec3: () => Vec3,
    Vec3Pool: () => Vec3Pool,
    WheelInfo: () => WheelInfo,
    World: () => World
  });
  var ObjectCollisionMatrix = class {
    /**
     * The matrix storage.
     */
    /**
     * @todo Remove useless constructor
     */
    constructor() {
      this.matrix = {};
    }
    /**
     * get
     */
    get(bi, bj) {
      let {
        id: i
      } = bi;
      let {
        id: j
      } = bj;
      if (j > i) {
        const temp = j;
        j = i;
        i = temp;
      }
      return `${i}-${j}` in this.matrix;
    }
    /**
     * set
     */
    set(bi, bj, value) {
      let {
        id: i
      } = bi;
      let {
        id: j
      } = bj;
      if (j > i) {
        const temp = j;
        j = i;
        i = temp;
      }
      if (value) {
        this.matrix[`${i}-${j}`] = true;
      } else {
        delete this.matrix[`${i}-${j}`];
      }
    }
    /**
     * Empty the matrix
     */
    reset() {
      this.matrix = {};
    }
    /**
     * Set max number of objects
     */
    setNumObjects(n) {
    }
  };
  var Mat3 = class _Mat3 {
    /**
     * A vector of length 9, containing all matrix elements.
     */
    /**
     * @param elements A vector of length 9, containing all matrix elements.
     */
    constructor(elements) {
      if (elements === void 0) {
        elements = [0, 0, 0, 0, 0, 0, 0, 0, 0];
      }
      this.elements = elements;
    }
    /**
     * Sets the matrix to identity
     * @todo Should perhaps be renamed to `setIdentity()` to be more clear.
     * @todo Create another function that immediately creates an identity matrix eg. `eye()`
     */
    identity() {
      const e = this.elements;
      e[0] = 1;
      e[1] = 0;
      e[2] = 0;
      e[3] = 0;
      e[4] = 1;
      e[5] = 0;
      e[6] = 0;
      e[7] = 0;
      e[8] = 1;
    }
    /**
     * Set all elements to zero
     */
    setZero() {
      const e = this.elements;
      e[0] = 0;
      e[1] = 0;
      e[2] = 0;
      e[3] = 0;
      e[4] = 0;
      e[5] = 0;
      e[6] = 0;
      e[7] = 0;
      e[8] = 0;
    }
    /**
     * Sets the matrix diagonal elements from a Vec3
     */
    setTrace(vector) {
      const e = this.elements;
      e[0] = vector.x;
      e[4] = vector.y;
      e[8] = vector.z;
    }
    /**
     * Gets the matrix diagonal elements
     */
    getTrace(target) {
      if (target === void 0) {
        target = new Vec3();
      }
      const e = this.elements;
      target.x = e[0];
      target.y = e[4];
      target.z = e[8];
      return target;
    }
    /**
     * Matrix-Vector multiplication
     * @param v The vector to multiply with
     * @param target Optional, target to save the result in.
     */
    vmult(v, target) {
      if (target === void 0) {
        target = new Vec3();
      }
      const e = this.elements;
      const x = v.x;
      const y = v.y;
      const z = v.z;
      target.x = e[0] * x + e[1] * y + e[2] * z;
      target.y = e[3] * x + e[4] * y + e[5] * z;
      target.z = e[6] * x + e[7] * y + e[8] * z;
      return target;
    }
    /**
     * Matrix-scalar multiplication
     */
    smult(s) {
      for (let i = 0; i < this.elements.length; i++) {
        this.elements[i] *= s;
      }
    }
    /**
     * Matrix multiplication
     * @param matrix Matrix to multiply with from left side.
     */
    mmult(matrix, target) {
      if (target === void 0) {
        target = new _Mat3();
      }
      const A = this.elements;
      const B = matrix.elements;
      const T = target.elements;
      const a11 = A[0], a12 = A[1], a13 = A[2], a21 = A[3], a22 = A[4], a23 = A[5], a31 = A[6], a32 = A[7], a33 = A[8];
      const b11 = B[0], b12 = B[1], b13 = B[2], b21 = B[3], b22 = B[4], b23 = B[5], b31 = B[6], b32 = B[7], b33 = B[8];
      T[0] = a11 * b11 + a12 * b21 + a13 * b31;
      T[1] = a11 * b12 + a12 * b22 + a13 * b32;
      T[2] = a11 * b13 + a12 * b23 + a13 * b33;
      T[3] = a21 * b11 + a22 * b21 + a23 * b31;
      T[4] = a21 * b12 + a22 * b22 + a23 * b32;
      T[5] = a21 * b13 + a22 * b23 + a23 * b33;
      T[6] = a31 * b11 + a32 * b21 + a33 * b31;
      T[7] = a31 * b12 + a32 * b22 + a33 * b32;
      T[8] = a31 * b13 + a32 * b23 + a33 * b33;
      return target;
    }
    /**
     * Scale each column of the matrix
     */
    scale(vector, target) {
      if (target === void 0) {
        target = new _Mat3();
      }
      const e = this.elements;
      const t = target.elements;
      for (let i = 0; i !== 3; i++) {
        t[3 * i + 0] = vector.x * e[3 * i + 0];
        t[3 * i + 1] = vector.y * e[3 * i + 1];
        t[3 * i + 2] = vector.z * e[3 * i + 2];
      }
      return target;
    }
    /**
     * Solve Ax=b
     * @param b The right hand side
     * @param target Optional. Target vector to save in.
     * @return The solution x
     * @todo should reuse arrays
     */
    solve(b2, target) {
      if (target === void 0) {
        target = new Vec3();
      }
      const nr = 3;
      const nc = 4;
      const eqns = [];
      let i;
      let j;
      for (i = 0; i < nr * nc; i++) {
        eqns.push(0);
      }
      for (i = 0; i < 3; i++) {
        for (j = 0; j < 3; j++) {
          eqns[i + nc * j] = this.elements[i + 3 * j];
        }
      }
      eqns[3 + 4 * 0] = b2.x;
      eqns[3 + 4 * 1] = b2.y;
      eqns[3 + 4 * 2] = b2.z;
      let n = 3;
      const k = n;
      let np;
      const kp = 4;
      let p;
      do {
        i = k - n;
        if (eqns[i + nc * i] === 0) {
          for (j = i + 1; j < k; j++) {
            if (eqns[i + nc * j] !== 0) {
              np = kp;
              do {
                p = kp - np;
                eqns[p + nc * i] += eqns[p + nc * j];
              } while (--np);
              break;
            }
          }
        }
        if (eqns[i + nc * i] !== 0) {
          for (j = i + 1; j < k; j++) {
            const multiplier = eqns[i + nc * j] / eqns[i + nc * i];
            np = kp;
            do {
              p = kp - np;
              eqns[p + nc * j] = p <= i ? 0 : eqns[p + nc * j] - eqns[p + nc * i] * multiplier;
            } while (--np);
          }
        }
      } while (--n);
      target.z = eqns[2 * nc + 3] / eqns[2 * nc + 2];
      target.y = (eqns[1 * nc + 3] - eqns[1 * nc + 2] * target.z) / eqns[1 * nc + 1];
      target.x = (eqns[0 * nc + 3] - eqns[0 * nc + 2] * target.z - eqns[0 * nc + 1] * target.y) / eqns[0 * nc + 0];
      if (isNaN(target.x) || isNaN(target.y) || isNaN(target.z) || target.x === Infinity || target.y === Infinity || target.z === Infinity) {
        throw `Could not solve equation! Got x=[${target.toString()}], b=[${b2.toString()}], A=[${this.toString()}]`;
      }
      return target;
    }
    /**
     * Get an element in the matrix by index. Index starts at 0, not 1!!!
     * @param value If provided, the matrix element will be set to this value.
     */
    e(row, column, value) {
      if (value === void 0) {
        return this.elements[column + 3 * row];
      } else {
        this.elements[column + 3 * row] = value;
      }
    }
    /**
     * Copy another matrix into this matrix object.
     */
    copy(matrix) {
      for (let i = 0; i < matrix.elements.length; i++) {
        this.elements[i] = matrix.elements[i];
      }
      return this;
    }
    /**
     * Returns a string representation of the matrix.
     */
    toString() {
      let r = "";
      const sep = ",";
      for (let i = 0; i < 9; i++) {
        r += this.elements[i] + sep;
      }
      return r;
    }
    /**
     * reverse the matrix
     * @param target Target matrix to save in.
     * @return The solution x
     */
    reverse(target) {
      if (target === void 0) {
        target = new _Mat3();
      }
      const nr = 3;
      const nc = 6;
      const eqns = reverse_eqns;
      let i;
      let j;
      for (i = 0; i < 3; i++) {
        for (j = 0; j < 3; j++) {
          eqns[i + nc * j] = this.elements[i + 3 * j];
        }
      }
      eqns[3 + 6 * 0] = 1;
      eqns[3 + 6 * 1] = 0;
      eqns[3 + 6 * 2] = 0;
      eqns[4 + 6 * 0] = 0;
      eqns[4 + 6 * 1] = 1;
      eqns[4 + 6 * 2] = 0;
      eqns[5 + 6 * 0] = 0;
      eqns[5 + 6 * 1] = 0;
      eqns[5 + 6 * 2] = 1;
      let n = 3;
      const k = n;
      let np;
      const kp = nc;
      let p;
      do {
        i = k - n;
        if (eqns[i + nc * i] === 0) {
          for (j = i + 1; j < k; j++) {
            if (eqns[i + nc * j] !== 0) {
              np = kp;
              do {
                p = kp - np;
                eqns[p + nc * i] += eqns[p + nc * j];
              } while (--np);
              break;
            }
          }
        }
        if (eqns[i + nc * i] !== 0) {
          for (j = i + 1; j < k; j++) {
            const multiplier = eqns[i + nc * j] / eqns[i + nc * i];
            np = kp;
            do {
              p = kp - np;
              eqns[p + nc * j] = p <= i ? 0 : eqns[p + nc * j] - eqns[p + nc * i] * multiplier;
            } while (--np);
          }
        }
      } while (--n);
      i = 2;
      do {
        j = i - 1;
        do {
          const multiplier = eqns[i + nc * j] / eqns[i + nc * i];
          np = nc;
          do {
            p = nc - np;
            eqns[p + nc * j] = eqns[p + nc * j] - eqns[p + nc * i] * multiplier;
          } while (--np);
        } while (j--);
      } while (--i);
      i = 2;
      do {
        const multiplier = 1 / eqns[i + nc * i];
        np = nc;
        do {
          p = nc - np;
          eqns[p + nc * i] = eqns[p + nc * i] * multiplier;
        } while (--np);
      } while (i--);
      i = 2;
      do {
        j = 2;
        do {
          p = eqns[nr + j + nc * i];
          if (isNaN(p) || p === Infinity) {
            throw `Could not reverse! A=[${this.toString()}]`;
          }
          target.e(i, j, p);
        } while (j--);
      } while (i--);
      return target;
    }
    /**
     * Set the matrix from a quaterion
     */
    setRotationFromQuaternion(q) {
      const x = q.x;
      const y = q.y;
      const z = q.z;
      const w = q.w;
      const x2 = x + x;
      const y2 = y + y;
      const z2 = z + z;
      const xx = x * x2;
      const xy = x * y2;
      const xz = x * z2;
      const yy = y * y2;
      const yz = y * z2;
      const zz = z * z2;
      const wx = w * x2;
      const wy = w * y2;
      const wz = w * z2;
      const e = this.elements;
      e[3 * 0 + 0] = 1 - (yy + zz);
      e[3 * 0 + 1] = xy - wz;
      e[3 * 0 + 2] = xz + wy;
      e[3 * 1 + 0] = xy + wz;
      e[3 * 1 + 1] = 1 - (xx + zz);
      e[3 * 1 + 2] = yz - wx;
      e[3 * 2 + 0] = xz - wy;
      e[3 * 2 + 1] = yz + wx;
      e[3 * 2 + 2] = 1 - (xx + yy);
      return this;
    }
    /**
     * Transpose the matrix
     * @param target Optional. Where to store the result.
     * @return The target Mat3, or a new Mat3 if target was omitted.
     */
    transpose(target) {
      if (target === void 0) {
        target = new _Mat3();
      }
      const M = this.elements;
      const T = target.elements;
      let tmp2;
      T[0] = M[0];
      T[4] = M[4];
      T[8] = M[8];
      tmp2 = M[1];
      T[1] = M[3];
      T[3] = tmp2;
      tmp2 = M[2];
      T[2] = M[6];
      T[6] = tmp2;
      tmp2 = M[5];
      T[5] = M[7];
      T[7] = tmp2;
      return target;
    }
  };
  var reverse_eqns = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  var Vec3 = class _Vec3 {
    constructor(x, y, z) {
      if (x === void 0) {
        x = 0;
      }
      if (y === void 0) {
        y = 0;
      }
      if (z === void 0) {
        z = 0;
      }
      this.x = x;
      this.y = y;
      this.z = z;
    }
    /**
     * Vector cross product
     * @param target Optional target to save in.
     */
    cross(vector, target) {
      if (target === void 0) {
        target = new _Vec3();
      }
      const vx = vector.x;
      const vy = vector.y;
      const vz = vector.z;
      const x = this.x;
      const y = this.y;
      const z = this.z;
      target.x = y * vz - z * vy;
      target.y = z * vx - x * vz;
      target.z = x * vy - y * vx;
      return target;
    }
    /**
     * Set the vectors' 3 elements
     */
    set(x, y, z) {
      this.x = x;
      this.y = y;
      this.z = z;
      return this;
    }
    /**
     * Set all components of the vector to zero.
     */
    setZero() {
      this.x = this.y = this.z = 0;
    }
    /**
     * Vector addition
     */
    vadd(vector, target) {
      if (target) {
        target.x = vector.x + this.x;
        target.y = vector.y + this.y;
        target.z = vector.z + this.z;
      } else {
        return new _Vec3(this.x + vector.x, this.y + vector.y, this.z + vector.z);
      }
    }
    /**
     * Vector subtraction
     * @param target Optional target to save in.
     */
    vsub(vector, target) {
      if (target) {
        target.x = this.x - vector.x;
        target.y = this.y - vector.y;
        target.z = this.z - vector.z;
      } else {
        return new _Vec3(this.x - vector.x, this.y - vector.y, this.z - vector.z);
      }
    }
    /**
     * Get the cross product matrix a_cross from a vector, such that a x b = a_cross * b = c
     *
     * See {@link https://www8.cs.umu.se/kurser/TDBD24/VT06/lectures/Lecture6.pdf Umeå University Lecture}
     */
    crossmat() {
      return new Mat3([0, -this.z, this.y, this.z, 0, -this.x, -this.y, this.x, 0]);
    }
    /**
     * Normalize the vector. Note that this changes the values in the vector.
      * @return Returns the norm of the vector
     */
    normalize() {
      const x = this.x;
      const y = this.y;
      const z = this.z;
      const n = Math.sqrt(x * x + y * y + z * z);
      if (n > 0) {
        const invN = 1 / n;
        this.x *= invN;
        this.y *= invN;
        this.z *= invN;
      } else {
        this.x = 0;
        this.y = 0;
        this.z = 0;
      }
      return n;
    }
    /**
     * Get the version of this vector that is of length 1.
     * @param target Optional target to save in
     * @return Returns the unit vector
     */
    unit(target) {
      if (target === void 0) {
        target = new _Vec3();
      }
      const x = this.x;
      const y = this.y;
      const z = this.z;
      let ninv = Math.sqrt(x * x + y * y + z * z);
      if (ninv > 0) {
        ninv = 1 / ninv;
        target.x = x * ninv;
        target.y = y * ninv;
        target.z = z * ninv;
      } else {
        target.x = 1;
        target.y = 0;
        target.z = 0;
      }
      return target;
    }
    /**
     * Get the length of the vector
     */
    length() {
      const x = this.x;
      const y = this.y;
      const z = this.z;
      return Math.sqrt(x * x + y * y + z * z);
    }
    /**
     * Get the squared length of the vector.
     */
    lengthSquared() {
      return this.dot(this);
    }
    /**
     * Get distance from this point to another point
     */
    distanceTo(p) {
      const x = this.x;
      const y = this.y;
      const z = this.z;
      const px = p.x;
      const py = p.y;
      const pz = p.z;
      return Math.sqrt((px - x) * (px - x) + (py - y) * (py - y) + (pz - z) * (pz - z));
    }
    /**
     * Get squared distance from this point to another point
     */
    distanceSquared(p) {
      const x = this.x;
      const y = this.y;
      const z = this.z;
      const px = p.x;
      const py = p.y;
      const pz = p.z;
      return (px - x) * (px - x) + (py - y) * (py - y) + (pz - z) * (pz - z);
    }
    /**
     * Multiply all the components of the vector with a scalar.
     * @param target The vector to save the result in.
     */
    scale(scalar, target) {
      if (target === void 0) {
        target = new _Vec3();
      }
      const x = this.x;
      const y = this.y;
      const z = this.z;
      target.x = scalar * x;
      target.y = scalar * y;
      target.z = scalar * z;
      return target;
    }
    /**
     * Multiply the vector with an other vector, component-wise.
     * @param target The vector to save the result in.
     */
    vmul(vector, target) {
      if (target === void 0) {
        target = new _Vec3();
      }
      target.x = vector.x * this.x;
      target.y = vector.y * this.y;
      target.z = vector.z * this.z;
      return target;
    }
    /**
     * Scale a vector and add it to this vector. Save the result in "target". (target = this + vector * scalar)
     * @param target The vector to save the result in.
     */
    addScaledVector(scalar, vector, target) {
      if (target === void 0) {
        target = new _Vec3();
      }
      target.x = this.x + scalar * vector.x;
      target.y = this.y + scalar * vector.y;
      target.z = this.z + scalar * vector.z;
      return target;
    }
    /**
     * Calculate dot product
     * @param vector
     */
    dot(vector) {
      return this.x * vector.x + this.y * vector.y + this.z * vector.z;
    }
    isZero() {
      return this.x === 0 && this.y === 0 && this.z === 0;
    }
    /**
     * Make the vector point in the opposite direction.
     * @param target Optional target to save in
     */
    negate(target) {
      if (target === void 0) {
        target = new _Vec3();
      }
      target.x = -this.x;
      target.y = -this.y;
      target.z = -this.z;
      return target;
    }
    /**
     * Compute two artificial tangents to the vector
     * @param t1 Vector object to save the first tangent in
     * @param t2 Vector object to save the second tangent in
     */
    tangents(t1, t2) {
      const norm = this.length();
      if (norm > 0) {
        const n = Vec3_tangents_n;
        const inorm = 1 / norm;
        n.set(this.x * inorm, this.y * inorm, this.z * inorm);
        const randVec = Vec3_tangents_randVec;
        if (Math.abs(n.x) < 0.9) {
          randVec.set(1, 0, 0);
          n.cross(randVec, t1);
        } else {
          randVec.set(0, 1, 0);
          n.cross(randVec, t1);
        }
        n.cross(t1, t2);
      } else {
        t1.set(1, 0, 0);
        t2.set(0, 1, 0);
      }
    }
    /**
     * Converts to a more readable format
     */
    toString() {
      return `${this.x},${this.y},${this.z}`;
    }
    /**
     * Converts to an array
     */
    toArray() {
      return [this.x, this.y, this.z];
    }
    /**
     * Copies value of source to this vector.
     */
    copy(vector) {
      this.x = vector.x;
      this.y = vector.y;
      this.z = vector.z;
      return this;
    }
    /**
     * Do a linear interpolation between two vectors
     * @param t A number between 0 and 1. 0 will make this function return u, and 1 will make it return v. Numbers in between will generate a vector in between them.
     */
    lerp(vector, t, target) {
      const x = this.x;
      const y = this.y;
      const z = this.z;
      target.x = x + (vector.x - x) * t;
      target.y = y + (vector.y - y) * t;
      target.z = z + (vector.z - z) * t;
    }
    /**
     * Check if a vector equals is almost equal to another one.
     */
    almostEquals(vector, precision) {
      if (precision === void 0) {
        precision = 1e-6;
      }
      if (Math.abs(this.x - vector.x) > precision || Math.abs(this.y - vector.y) > precision || Math.abs(this.z - vector.z) > precision) {
        return false;
      }
      return true;
    }
    /**
     * Check if a vector is almost zero
     */
    almostZero(precision) {
      if (precision === void 0) {
        precision = 1e-6;
      }
      if (Math.abs(this.x) > precision || Math.abs(this.y) > precision || Math.abs(this.z) > precision) {
        return false;
      }
      return true;
    }
    /**
     * Check if the vector is anti-parallel to another vector.
     * @param precision Set to zero for exact comparisons
     */
    isAntiparallelTo(vector, precision) {
      this.negate(antip_neg);
      return antip_neg.almostEquals(vector, precision);
    }
    /**
     * Clone the vector
     */
    clone() {
      return new _Vec3(this.x, this.y, this.z);
    }
  };
  Vec3.ZERO = new Vec3(0, 0, 0);
  Vec3.UNIT_X = new Vec3(1, 0, 0);
  Vec3.UNIT_Y = new Vec3(0, 1, 0);
  Vec3.UNIT_Z = new Vec3(0, 0, 1);
  var Vec3_tangents_n = new Vec3();
  var Vec3_tangents_randVec = new Vec3();
  var antip_neg = new Vec3();
  var AABB = class _AABB {
    /**
     * The lower bound of the bounding box
     */
    /**
     * The upper bound of the bounding box
     */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      this.lowerBound = new Vec3();
      this.upperBound = new Vec3();
      if (options.lowerBound) {
        this.lowerBound.copy(options.lowerBound);
      }
      if (options.upperBound) {
        this.upperBound.copy(options.upperBound);
      }
    }
    /**
     * Set the AABB bounds from a set of points.
     * @param points An array of Vec3's.
     * @return The self object
     */
    setFromPoints(points, position, quaternion, skinSize) {
      const l = this.lowerBound;
      const u = this.upperBound;
      const q = quaternion;
      l.copy(points[0]);
      if (q) {
        q.vmult(l, l);
      }
      u.copy(l);
      for (let i = 1; i < points.length; i++) {
        let p = points[i];
        if (q) {
          q.vmult(p, tmp$1);
          p = tmp$1;
        }
        if (p.x > u.x) {
          u.x = p.x;
        }
        if (p.x < l.x) {
          l.x = p.x;
        }
        if (p.y > u.y) {
          u.y = p.y;
        }
        if (p.y < l.y) {
          l.y = p.y;
        }
        if (p.z > u.z) {
          u.z = p.z;
        }
        if (p.z < l.z) {
          l.z = p.z;
        }
      }
      if (position) {
        position.vadd(l, l);
        position.vadd(u, u);
      }
      if (skinSize) {
        l.x -= skinSize;
        l.y -= skinSize;
        l.z -= skinSize;
        u.x += skinSize;
        u.y += skinSize;
        u.z += skinSize;
      }
      return this;
    }
    /**
     * Copy bounds from an AABB to this AABB
     * @param aabb Source to copy from
     * @return The this object, for chainability
     */
    copy(aabb) {
      this.lowerBound.copy(aabb.lowerBound);
      this.upperBound.copy(aabb.upperBound);
      return this;
    }
    /**
     * Clone an AABB
     */
    clone() {
      return new _AABB().copy(this);
    }
    /**
     * Extend this AABB so that it covers the given AABB too.
     */
    extend(aabb) {
      this.lowerBound.x = Math.min(this.lowerBound.x, aabb.lowerBound.x);
      this.upperBound.x = Math.max(this.upperBound.x, aabb.upperBound.x);
      this.lowerBound.y = Math.min(this.lowerBound.y, aabb.lowerBound.y);
      this.upperBound.y = Math.max(this.upperBound.y, aabb.upperBound.y);
      this.lowerBound.z = Math.min(this.lowerBound.z, aabb.lowerBound.z);
      this.upperBound.z = Math.max(this.upperBound.z, aabb.upperBound.z);
    }
    /**
     * Returns true if the given AABB overlaps this AABB.
     */
    overlaps(aabb) {
      const l1 = this.lowerBound;
      const u1 = this.upperBound;
      const l2 = aabb.lowerBound;
      const u2 = aabb.upperBound;
      const overlapsX = l2.x <= u1.x && u1.x <= u2.x || l1.x <= u2.x && u2.x <= u1.x;
      const overlapsY = l2.y <= u1.y && u1.y <= u2.y || l1.y <= u2.y && u2.y <= u1.y;
      const overlapsZ = l2.z <= u1.z && u1.z <= u2.z || l1.z <= u2.z && u2.z <= u1.z;
      return overlapsX && overlapsY && overlapsZ;
    }
    // Mostly for debugging
    volume() {
      const l = this.lowerBound;
      const u = this.upperBound;
      return (u.x - l.x) * (u.y - l.y) * (u.z - l.z);
    }
    /**
     * Returns true if the given AABB is fully contained in this AABB.
     */
    contains(aabb) {
      const l1 = this.lowerBound;
      const u1 = this.upperBound;
      const l2 = aabb.lowerBound;
      const u2 = aabb.upperBound;
      return l1.x <= l2.x && u1.x >= u2.x && l1.y <= l2.y && u1.y >= u2.y && l1.z <= l2.z && u1.z >= u2.z;
    }
    getCorners(a2, b2, c2, d, e, f, g, h) {
      const l = this.lowerBound;
      const u = this.upperBound;
      a2.copy(l);
      b2.set(u.x, l.y, l.z);
      c2.set(u.x, u.y, l.z);
      d.set(l.x, u.y, u.z);
      e.set(u.x, l.y, u.z);
      f.set(l.x, u.y, l.z);
      g.set(l.x, l.y, u.z);
      h.copy(u);
    }
    /**
     * Get the representation of an AABB in another frame.
     * @return The "target" AABB object.
     */
    toLocalFrame(frame, target) {
      const corners = transformIntoFrame_corners;
      const a2 = corners[0];
      const b2 = corners[1];
      const c2 = corners[2];
      const d = corners[3];
      const e = corners[4];
      const f = corners[5];
      const g = corners[6];
      const h = corners[7];
      this.getCorners(a2, b2, c2, d, e, f, g, h);
      for (let i = 0; i !== 8; i++) {
        const corner = corners[i];
        frame.pointToLocal(corner, corner);
      }
      return target.setFromPoints(corners);
    }
    /**
     * Get the representation of an AABB in the global frame.
     * @return The "target" AABB object.
     */
    toWorldFrame(frame, target) {
      const corners = transformIntoFrame_corners;
      const a2 = corners[0];
      const b2 = corners[1];
      const c2 = corners[2];
      const d = corners[3];
      const e = corners[4];
      const f = corners[5];
      const g = corners[6];
      const h = corners[7];
      this.getCorners(a2, b2, c2, d, e, f, g, h);
      for (let i = 0; i !== 8; i++) {
        const corner = corners[i];
        frame.pointToWorld(corner, corner);
      }
      return target.setFromPoints(corners);
    }
    /**
     * Check if the AABB is hit by a ray.
     */
    overlapsRay(ray) {
      const {
        direction,
        from
      } = ray;
      const dirFracX = 1 / direction.x;
      const dirFracY = 1 / direction.y;
      const dirFracZ = 1 / direction.z;
      const t1 = (this.lowerBound.x - from.x) * dirFracX;
      const t2 = (this.upperBound.x - from.x) * dirFracX;
      const t3 = (this.lowerBound.y - from.y) * dirFracY;
      const t4 = (this.upperBound.y - from.y) * dirFracY;
      const t5 = (this.lowerBound.z - from.z) * dirFracZ;
      const t6 = (this.upperBound.z - from.z) * dirFracZ;
      const tmin = Math.max(Math.max(Math.min(t1, t2), Math.min(t3, t4)), Math.min(t5, t6));
      const tmax = Math.min(Math.min(Math.max(t1, t2), Math.max(t3, t4)), Math.max(t5, t6));
      if (tmax < 0) {
        return false;
      }
      if (tmin > tmax) {
        return false;
      }
      return true;
    }
  };
  var tmp$1 = new Vec3();
  var transformIntoFrame_corners = [new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3()];
  var ArrayCollisionMatrix = class {
    /**
     * The matrix storage.
     */
    constructor() {
      this.matrix = [];
    }
    /**
     * Get an element
     */
    get(bi, bj) {
      let {
        index: i
      } = bi;
      let {
        index: j
      } = bj;
      if (j > i) {
        const temp = j;
        j = i;
        i = temp;
      }
      return this.matrix[(i * (i + 1) >> 1) + j - 1];
    }
    /**
     * Set an element
     */
    set(bi, bj, value) {
      let {
        index: i
      } = bi;
      let {
        index: j
      } = bj;
      if (j > i) {
        const temp = j;
        j = i;
        i = temp;
      }
      this.matrix[(i * (i + 1) >> 1) + j - 1] = value ? 1 : 0;
    }
    /**
     * Sets all elements to zero
     */
    reset() {
      for (let i = 0, l = this.matrix.length; i !== l; i++) {
        this.matrix[i] = 0;
      }
    }
    /**
     * Sets the max number of objects
     */
    setNumObjects(n) {
      this.matrix.length = n * (n - 1) >> 1;
    }
  };
  var EventTarget = class {
    /**
     * Add an event listener
     * @return The self object, for chainability.
     */
    addEventListener(type, listener) {
      if (this._listeners === void 0) {
        this._listeners = {};
      }
      const listeners = this._listeners;
      if (listeners[type] === void 0) {
        listeners[type] = [];
      }
      if (!listeners[type].includes(listener)) {
        listeners[type].push(listener);
      }
      return this;
    }
    /**
     * Check if an event listener is added
     */
    hasEventListener(type, listener) {
      if (this._listeners === void 0) {
        return false;
      }
      const listeners = this._listeners;
      if (listeners[type] !== void 0 && listeners[type].includes(listener)) {
        return true;
      }
      return false;
    }
    /**
     * Check if any event listener of the given type is added
     */
    hasAnyEventListener(type) {
      if (this._listeners === void 0) {
        return false;
      }
      const listeners = this._listeners;
      return listeners[type] !== void 0;
    }
    /**
     * Remove an event listener
     * @return The self object, for chainability.
     */
    removeEventListener(type, listener) {
      if (this._listeners === void 0) {
        return this;
      }
      const listeners = this._listeners;
      if (listeners[type] === void 0) {
        return this;
      }
      const index = listeners[type].indexOf(listener);
      if (index !== -1) {
        listeners[type].splice(index, 1);
      }
      return this;
    }
    /**
     * Emit an event.
     * @return The self object, for chainability.
     */
    dispatchEvent(event) {
      if (this._listeners === void 0) {
        return this;
      }
      const listeners = this._listeners;
      const listenerArray = listeners[event.type];
      if (listenerArray !== void 0) {
        event.target = this;
        for (let i = 0, l = listenerArray.length; i < l; i++) {
          listenerArray[i].call(this, event);
        }
      }
      return this;
    }
  };
  var Quaternion = class _Quaternion {
    constructor(x, y, z, w) {
      if (x === void 0) {
        x = 0;
      }
      if (y === void 0) {
        y = 0;
      }
      if (z === void 0) {
        z = 0;
      }
      if (w === void 0) {
        w = 1;
      }
      this.x = x;
      this.y = y;
      this.z = z;
      this.w = w;
    }
    /**
     * Set the value of the quaternion.
     */
    set(x, y, z, w) {
      this.x = x;
      this.y = y;
      this.z = z;
      this.w = w;
      return this;
    }
    /**
     * Convert to a readable format
     * @return "x,y,z,w"
     */
    toString() {
      return `${this.x},${this.y},${this.z},${this.w}`;
    }
    /**
     * Convert to an Array
     * @return [x, y, z, w]
     */
    toArray() {
      return [this.x, this.y, this.z, this.w];
    }
    /**
     * Set the quaternion components given an axis and an angle in radians.
     */
    setFromAxisAngle(vector, angle) {
      const s = Math.sin(angle * 0.5);
      this.x = vector.x * s;
      this.y = vector.y * s;
      this.z = vector.z * s;
      this.w = Math.cos(angle * 0.5);
      return this;
    }
    /**
     * Converts the quaternion to [ axis, angle ] representation.
     * @param targetAxis A vector object to reuse for storing the axis.
     * @return An array, first element is the axis and the second is the angle in radians.
     */
    toAxisAngle(targetAxis) {
      if (targetAxis === void 0) {
        targetAxis = new Vec3();
      }
      this.normalize();
      const angle = 2 * Math.acos(this.w);
      const s = Math.sqrt(1 - this.w * this.w);
      if (s < 1e-3) {
        targetAxis.x = this.x;
        targetAxis.y = this.y;
        targetAxis.z = this.z;
      } else {
        targetAxis.x = this.x / s;
        targetAxis.y = this.y / s;
        targetAxis.z = this.z / s;
      }
      return [targetAxis, angle];
    }
    /**
     * Set the quaternion value given two vectors. The resulting rotation will be the needed rotation to rotate u to v.
     */
    setFromVectors(u, v) {
      if (u.isAntiparallelTo(v)) {
        const t1 = sfv_t1;
        const t2 = sfv_t2;
        u.tangents(t1, t2);
        this.setFromAxisAngle(t1, Math.PI);
      } else {
        const a2 = u.cross(v);
        this.x = a2.x;
        this.y = a2.y;
        this.z = a2.z;
        this.w = Math.sqrt(u.length() ** 2 * v.length() ** 2) + u.dot(v);
        this.normalize();
      }
      return this;
    }
    /**
     * Multiply the quaternion with an other quaternion.
     */
    mult(quat, target) {
      if (target === void 0) {
        target = new _Quaternion();
      }
      const ax = this.x;
      const ay = this.y;
      const az = this.z;
      const aw = this.w;
      const bx = quat.x;
      const by = quat.y;
      const bz = quat.z;
      const bw = quat.w;
      target.x = ax * bw + aw * bx + ay * bz - az * by;
      target.y = ay * bw + aw * by + az * bx - ax * bz;
      target.z = az * bw + aw * bz + ax * by - ay * bx;
      target.w = aw * bw - ax * bx - ay * by - az * bz;
      return target;
    }
    /**
     * Get the inverse quaternion rotation.
     */
    inverse(target) {
      if (target === void 0) {
        target = new _Quaternion();
      }
      const x = this.x;
      const y = this.y;
      const z = this.z;
      const w = this.w;
      this.conjugate(target);
      const inorm2 = 1 / (x * x + y * y + z * z + w * w);
      target.x *= inorm2;
      target.y *= inorm2;
      target.z *= inorm2;
      target.w *= inorm2;
      return target;
    }
    /**
     * Get the quaternion conjugate
     */
    conjugate(target) {
      if (target === void 0) {
        target = new _Quaternion();
      }
      target.x = -this.x;
      target.y = -this.y;
      target.z = -this.z;
      target.w = this.w;
      return target;
    }
    /**
     * Normalize the quaternion. Note that this changes the values of the quaternion.
     */
    normalize() {
      let l = Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
      if (l === 0) {
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.w = 0;
      } else {
        l = 1 / l;
        this.x *= l;
        this.y *= l;
        this.z *= l;
        this.w *= l;
      }
      return this;
    }
    /**
     * Approximation of quaternion normalization. Works best when quat is already almost-normalized.
     * @author unphased, https://github.com/unphased
     */
    normalizeFast() {
      const f = (3 - (this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)) / 2;
      if (f === 0) {
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.w = 0;
      } else {
        this.x *= f;
        this.y *= f;
        this.z *= f;
        this.w *= f;
      }
      return this;
    }
    /**
     * Multiply the quaternion by a vector
     */
    vmult(v, target) {
      if (target === void 0) {
        target = new Vec3();
      }
      const x = v.x;
      const y = v.y;
      const z = v.z;
      const qx = this.x;
      const qy = this.y;
      const qz = this.z;
      const qw = this.w;
      const ix = qw * x + qy * z - qz * y;
      const iy = qw * y + qz * x - qx * z;
      const iz = qw * z + qx * y - qy * x;
      const iw = -qx * x - qy * y - qz * z;
      target.x = ix * qw + iw * -qx + iy * -qz - iz * -qy;
      target.y = iy * qw + iw * -qy + iz * -qx - ix * -qz;
      target.z = iz * qw + iw * -qz + ix * -qy - iy * -qx;
      return target;
    }
    /**
     * Copies value of source to this quaternion.
     * @return this
     */
    copy(quat) {
      this.x = quat.x;
      this.y = quat.y;
      this.z = quat.z;
      this.w = quat.w;
      return this;
    }
    /**
     * Convert the quaternion to euler angle representation. Order: YZX, as this page describes: https://www.euclideanspace.com/maths/standards/index.htm
     * @param order Three-character string, defaults to "YZX"
     */
    toEuler(target, order) {
      if (order === void 0) {
        order = "YZX";
      }
      let heading;
      let attitude;
      let bank;
      const x = this.x;
      const y = this.y;
      const z = this.z;
      const w = this.w;
      switch (order) {
        case "YZX":
          const test = x * y + z * w;
          if (test > 0.499) {
            heading = 2 * Math.atan2(x, w);
            attitude = Math.PI / 2;
            bank = 0;
          }
          if (test < -0.499) {
            heading = -2 * Math.atan2(x, w);
            attitude = -Math.PI / 2;
            bank = 0;
          }
          if (heading === void 0) {
            const sqx = x * x;
            const sqy = y * y;
            const sqz = z * z;
            heading = Math.atan2(2 * y * w - 2 * x * z, 1 - 2 * sqy - 2 * sqz);
            attitude = Math.asin(2 * test);
            bank = Math.atan2(2 * x * w - 2 * y * z, 1 - 2 * sqx - 2 * sqz);
          }
          break;
        default:
          throw new Error(`Euler order ${order} not supported yet.`);
      }
      target.y = heading;
      target.z = attitude;
      target.x = bank;
    }
    /**
     * Set the quaternion components given Euler angle representation.
     *
     * @param order The order to apply angles: 'XYZ' or 'YXZ' or any other combination.
     *
     * See {@link https://www.mathworks.com/matlabcentral/fileexchange/20696-function-to-convert-between-dcm-euler-angles-quaternions-and-euler-vectors MathWorks} reference
     */
    setFromEuler(x, y, z, order) {
      if (order === void 0) {
        order = "XYZ";
      }
      const c1 = Math.cos(x / 2);
      const c2 = Math.cos(y / 2);
      const c3 = Math.cos(z / 2);
      const s1 = Math.sin(x / 2);
      const s2 = Math.sin(y / 2);
      const s3 = Math.sin(z / 2);
      if (order === "XYZ") {
        this.x = s1 * c2 * c3 + c1 * s2 * s3;
        this.y = c1 * s2 * c3 - s1 * c2 * s3;
        this.z = c1 * c2 * s3 + s1 * s2 * c3;
        this.w = c1 * c2 * c3 - s1 * s2 * s3;
      } else if (order === "YXZ") {
        this.x = s1 * c2 * c3 + c1 * s2 * s3;
        this.y = c1 * s2 * c3 - s1 * c2 * s3;
        this.z = c1 * c2 * s3 - s1 * s2 * c3;
        this.w = c1 * c2 * c3 + s1 * s2 * s3;
      } else if (order === "ZXY") {
        this.x = s1 * c2 * c3 - c1 * s2 * s3;
        this.y = c1 * s2 * c3 + s1 * c2 * s3;
        this.z = c1 * c2 * s3 + s1 * s2 * c3;
        this.w = c1 * c2 * c3 - s1 * s2 * s3;
      } else if (order === "ZYX") {
        this.x = s1 * c2 * c3 - c1 * s2 * s3;
        this.y = c1 * s2 * c3 + s1 * c2 * s3;
        this.z = c1 * c2 * s3 - s1 * s2 * c3;
        this.w = c1 * c2 * c3 + s1 * s2 * s3;
      } else if (order === "YZX") {
        this.x = s1 * c2 * c3 + c1 * s2 * s3;
        this.y = c1 * s2 * c3 + s1 * c2 * s3;
        this.z = c1 * c2 * s3 - s1 * s2 * c3;
        this.w = c1 * c2 * c3 - s1 * s2 * s3;
      } else if (order === "XZY") {
        this.x = s1 * c2 * c3 - c1 * s2 * s3;
        this.y = c1 * s2 * c3 - s1 * c2 * s3;
        this.z = c1 * c2 * s3 + s1 * s2 * c3;
        this.w = c1 * c2 * c3 + s1 * s2 * s3;
      }
      return this;
    }
    clone() {
      return new _Quaternion(this.x, this.y, this.z, this.w);
    }
    /**
     * Performs a spherical linear interpolation between two quat
     *
     * @param toQuat second operand
     * @param t interpolation amount between the self quaternion and toQuat
     * @param target A quaternion to store the result in. If not provided, a new one will be created.
     * @returns {Quaternion} The "target" object
     */
    slerp(toQuat, t, target) {
      if (target === void 0) {
        target = new _Quaternion();
      }
      const ax = this.x;
      const ay = this.y;
      const az = this.z;
      const aw = this.w;
      let bx = toQuat.x;
      let by = toQuat.y;
      let bz = toQuat.z;
      let bw = toQuat.w;
      let omega;
      let cosom;
      let sinom;
      let scale0;
      let scale1;
      cosom = ax * bx + ay * by + az * bz + aw * bw;
      if (cosom < 0) {
        cosom = -cosom;
        bx = -bx;
        by = -by;
        bz = -bz;
        bw = -bw;
      }
      if (1 - cosom > 1e-6) {
        omega = Math.acos(cosom);
        sinom = Math.sin(omega);
        scale0 = Math.sin((1 - t) * omega) / sinom;
        scale1 = Math.sin(t * omega) / sinom;
      } else {
        scale0 = 1 - t;
        scale1 = t;
      }
      target.x = scale0 * ax + scale1 * bx;
      target.y = scale0 * ay + scale1 * by;
      target.z = scale0 * az + scale1 * bz;
      target.w = scale0 * aw + scale1 * bw;
      return target;
    }
    /**
     * Rotate an absolute orientation quaternion given an angular velocity and a time step.
     */
    integrate(angularVelocity, dt, angularFactor, target) {
      if (target === void 0) {
        target = new _Quaternion();
      }
      const ax = angularVelocity.x * angularFactor.x, ay = angularVelocity.y * angularFactor.y, az = angularVelocity.z * angularFactor.z, bx = this.x, by = this.y, bz = this.z, bw = this.w;
      const half_dt = dt * 0.5;
      target.x += half_dt * (ax * bw + ay * bz - az * by);
      target.y += half_dt * (ay * bw + az * bx - ax * bz);
      target.z += half_dt * (az * bw + ax * by - ay * bx);
      target.w += half_dt * (-ax * bx - ay * by - az * bz);
      return target;
    }
  };
  var sfv_t1 = new Vec3();
  var sfv_t2 = new Vec3();
  var SHAPE_TYPES = {
    /** SPHERE */
    SPHERE: 1,
    /** PLANE */
    PLANE: 2,
    /** BOX */
    BOX: 4,
    /** COMPOUND */
    COMPOUND: 8,
    /** CONVEXPOLYHEDRON */
    CONVEXPOLYHEDRON: 16,
    /** HEIGHTFIELD */
    HEIGHTFIELD: 32,
    /** PARTICLE */
    PARTICLE: 64,
    /** CYLINDER */
    CYLINDER: 128,
    /** TRIMESH */
    TRIMESH: 256
  };
  var Shape = class _Shape {
    /**
     * Identifier of the Shape.
     */
    /**
     * The type of this shape. Must be set to an int > 0 by subclasses.
     */
    /**
     * The local bounding sphere radius of this shape.
     */
    /**
     * Whether to produce contact forces when in contact with other bodies. Note that contacts will be generated, but they will be disabled.
     * @default true
     */
    /**
     * @default 1
     */
    /**
     * @default -1
     */
    /**
     * Optional material of the shape that regulates contact properties.
     */
    /**
     * The body to which the shape is added to.
     */
    /**
     * All the Shape types.
     */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      this.id = _Shape.idCounter++;
      this.type = options.type || 0;
      this.boundingSphereRadius = 0;
      this.collisionResponse = options.collisionResponse ? options.collisionResponse : true;
      this.collisionFilterGroup = options.collisionFilterGroup !== void 0 ? options.collisionFilterGroup : 1;
      this.collisionFilterMask = options.collisionFilterMask !== void 0 ? options.collisionFilterMask : -1;
      this.material = options.material ? options.material : null;
      this.body = null;
    }
    /**
     * Computes the bounding sphere radius.
     * The result is stored in the property `.boundingSphereRadius`
     */
    updateBoundingSphereRadius() {
      throw `computeBoundingSphereRadius() not implemented for shape type ${this.type}`;
    }
    /**
     * Get the volume of this shape
     */
    volume() {
      throw `volume() not implemented for shape type ${this.type}`;
    }
    /**
     * Calculates the inertia in the local frame for this shape.
     * @see http://en.wikipedia.org/wiki/List_of_moments_of_inertia
     */
    calculateLocalInertia(mass, target) {
      throw `calculateLocalInertia() not implemented for shape type ${this.type}`;
    }
    /**
     * @todo use abstract for these kind of methods
     */
    calculateWorldAABB(pos, quat, min, max) {
      throw `calculateWorldAABB() not implemented for shape type ${this.type}`;
    }
  };
  Shape.idCounter = 0;
  Shape.types = SHAPE_TYPES;
  var Transform = class _Transform {
    /**
     * position
     */
    /**
     * quaternion
     */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      this.position = new Vec3();
      this.quaternion = new Quaternion();
      if (options.position) {
        this.position.copy(options.position);
      }
      if (options.quaternion) {
        this.quaternion.copy(options.quaternion);
      }
    }
    /**
     * Get a global point in local transform coordinates.
     */
    pointToLocal(worldPoint, result) {
      return _Transform.pointToLocalFrame(this.position, this.quaternion, worldPoint, result);
    }
    /**
     * Get a local point in global transform coordinates.
     */
    pointToWorld(localPoint, result) {
      return _Transform.pointToWorldFrame(this.position, this.quaternion, localPoint, result);
    }
    /**
     * vectorToWorldFrame
     */
    vectorToWorldFrame(localVector, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      this.quaternion.vmult(localVector, result);
      return result;
    }
    /**
     * pointToLocalFrame
     */
    static pointToLocalFrame(position, quaternion, worldPoint, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      worldPoint.vsub(position, result);
      quaternion.conjugate(tmpQuat$1);
      tmpQuat$1.vmult(result, result);
      return result;
    }
    /**
     * pointToWorldFrame
     */
    static pointToWorldFrame(position, quaternion, localPoint, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      quaternion.vmult(localPoint, result);
      result.vadd(position, result);
      return result;
    }
    /**
     * vectorToWorldFrame
     */
    static vectorToWorldFrame(quaternion, localVector, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      quaternion.vmult(localVector, result);
      return result;
    }
    /**
     * vectorToLocalFrame
     */
    static vectorToLocalFrame(position, quaternion, worldVector, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      quaternion.w *= -1;
      quaternion.vmult(worldVector, result);
      quaternion.w *= -1;
      return result;
    }
  };
  var tmpQuat$1 = new Quaternion();
  var ConvexPolyhedron = class _ConvexPolyhedron extends Shape {
    /** vertices */
    /**
     * Array of integer arrays, indicating which vertices each face consists of
     */
    /** faceNormals */
    /** worldVertices */
    /** worldVerticesNeedsUpdate */
    /** worldFaceNormals */
    /** worldFaceNormalsNeedsUpdate */
    /**
     * If given, these locally defined, normalized axes are the only ones being checked when doing separating axis check.
     */
    /** uniqueEdges */
    /**
     * @param vertices An array of Vec3's
     * @param faces Array of integer arrays, describing which vertices that is included in each face.
     */
    constructor(props) {
      if (props === void 0) {
        props = {};
      }
      const {
        vertices = [],
        faces = [],
        normals = [],
        axes,
        boundingSphereRadius
      } = props;
      super({
        type: Shape.types.CONVEXPOLYHEDRON
      });
      this.vertices = vertices;
      this.faces = faces;
      this.faceNormals = normals;
      if (this.faceNormals.length === 0) {
        this.computeNormals();
      }
      if (!boundingSphereRadius) {
        this.updateBoundingSphereRadius();
      } else {
        this.boundingSphereRadius = boundingSphereRadius;
      }
      this.worldVertices = [];
      this.worldVerticesNeedsUpdate = true;
      this.worldFaceNormals = [];
      this.worldFaceNormalsNeedsUpdate = true;
      this.uniqueAxes = axes ? axes.slice() : null;
      this.uniqueEdges = [];
      this.computeEdges();
    }
    /**
     * Computes uniqueEdges
     */
    computeEdges() {
      const faces = this.faces;
      const vertices = this.vertices;
      const edges = this.uniqueEdges;
      edges.length = 0;
      const edge = new Vec3();
      for (let i = 0; i !== faces.length; i++) {
        const face = faces[i];
        const numVertices = face.length;
        for (let j = 0; j !== numVertices; j++) {
          const k = (j + 1) % numVertices;
          vertices[face[j]].vsub(vertices[face[k]], edge);
          edge.normalize();
          let found = false;
          for (let p = 0; p !== edges.length; p++) {
            if (edges[p].almostEquals(edge) || edges[p].almostEquals(edge)) {
              found = true;
              break;
            }
          }
          if (!found) {
            edges.push(edge.clone());
          }
        }
      }
    }
    /**
     * Compute the normals of the faces.
     * Will reuse existing Vec3 objects in the `faceNormals` array if they exist.
     */
    computeNormals() {
      this.faceNormals.length = this.faces.length;
      for (let i = 0; i < this.faces.length; i++) {
        for (let j = 0; j < this.faces[i].length; j++) {
          if (!this.vertices[this.faces[i][j]]) {
            throw new Error(`Vertex ${this.faces[i][j]} not found!`);
          }
        }
        const n = this.faceNormals[i] || new Vec3();
        this.getFaceNormal(i, n);
        n.negate(n);
        this.faceNormals[i] = n;
        const vertex = this.vertices[this.faces[i][0]];
        if (n.dot(vertex) < 0) {
          console.error(`.faceNormals[${i}] = Vec3(${n.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);
          for (let j = 0; j < this.faces[i].length; j++) {
            console.warn(`.vertices[${this.faces[i][j]}] = Vec3(${this.vertices[this.faces[i][j]].toString()})`);
          }
        }
      }
    }
    /**
     * Compute the normal of a face from its vertices
     */
    getFaceNormal(i, target) {
      const f = this.faces[i];
      const va2 = this.vertices[f[0]];
      const vb2 = this.vertices[f[1]];
      const vc2 = this.vertices[f[2]];
      _ConvexPolyhedron.computeNormal(va2, vb2, vc2, target);
    }
    /**
     * Get face normal given 3 vertices
     */
    static computeNormal(va2, vb2, vc2, target) {
      const cb2 = new Vec3();
      const ab2 = new Vec3();
      vb2.vsub(va2, ab2);
      vc2.vsub(vb2, cb2);
      cb2.cross(ab2, target);
      if (!target.isZero()) {
        target.normalize();
      }
    }
    /**
     * @param minDist Clamp distance
     * @param result The an array of contact point objects, see clipFaceAgainstHull
     */
    clipAgainstHull(posA, quatA, hullB, posB, quatB, separatingNormal, minDist, maxDist, result) {
      const WorldNormal = new Vec3();
      let closestFaceB = -1;
      let dmax = -Number.MAX_VALUE;
      for (let face = 0; face < hullB.faces.length; face++) {
        WorldNormal.copy(hullB.faceNormals[face]);
        quatB.vmult(WorldNormal, WorldNormal);
        const d = WorldNormal.dot(separatingNormal);
        if (d > dmax) {
          dmax = d;
          closestFaceB = face;
        }
      }
      const worldVertsB1 = [];
      for (let i = 0; i < hullB.faces[closestFaceB].length; i++) {
        const b2 = hullB.vertices[hullB.faces[closestFaceB][i]];
        const worldb = new Vec3();
        worldb.copy(b2);
        quatB.vmult(worldb, worldb);
        posB.vadd(worldb, worldb);
        worldVertsB1.push(worldb);
      }
      if (closestFaceB >= 0) {
        this.clipFaceAgainstHull(separatingNormal, posA, quatA, worldVertsB1, minDist, maxDist, result);
      }
    }
    /**
     * Find the separating axis between this hull and another
     * @param target The target vector to save the axis in
     * @return Returns false if a separation is found, else true
     */
    findSeparatingAxis(hullB, posA, quatA, posB, quatB, target, faceListA, faceListB) {
      const faceANormalWS3 = new Vec3();
      const Worldnormal1 = new Vec3();
      const deltaC = new Vec3();
      const worldEdge0 = new Vec3();
      const worldEdge1 = new Vec3();
      const Cross = new Vec3();
      let dmin = Number.MAX_VALUE;
      const hullA = this;
      if (!hullA.uniqueAxes) {
        const numFacesA = faceListA ? faceListA.length : hullA.faces.length;
        for (let i = 0; i < numFacesA; i++) {
          const fi = faceListA ? faceListA[i] : i;
          faceANormalWS3.copy(hullA.faceNormals[fi]);
          quatA.vmult(faceANormalWS3, faceANormalWS3);
          const d = hullA.testSepAxis(faceANormalWS3, hullB, posA, quatA, posB, quatB);
          if (d === false) {
            return false;
          }
          if (d < dmin) {
            dmin = d;
            target.copy(faceANormalWS3);
          }
        }
      } else {
        for (let i = 0; i !== hullA.uniqueAxes.length; i++) {
          quatA.vmult(hullA.uniqueAxes[i], faceANormalWS3);
          const d = hullA.testSepAxis(faceANormalWS3, hullB, posA, quatA, posB, quatB);
          if (d === false) {
            return false;
          }
          if (d < dmin) {
            dmin = d;
            target.copy(faceANormalWS3);
          }
        }
      }
      if (!hullB.uniqueAxes) {
        const numFacesB = faceListB ? faceListB.length : hullB.faces.length;
        for (let i = 0; i < numFacesB; i++) {
          const fi = faceListB ? faceListB[i] : i;
          Worldnormal1.copy(hullB.faceNormals[fi]);
          quatB.vmult(Worldnormal1, Worldnormal1);
          const d = hullA.testSepAxis(Worldnormal1, hullB, posA, quatA, posB, quatB);
          if (d === false) {
            return false;
          }
          if (d < dmin) {
            dmin = d;
            target.copy(Worldnormal1);
          }
        }
      } else {
        for (let i = 0; i !== hullB.uniqueAxes.length; i++) {
          quatB.vmult(hullB.uniqueAxes[i], Worldnormal1);
          const d = hullA.testSepAxis(Worldnormal1, hullB, posA, quatA, posB, quatB);
          if (d === false) {
            return false;
          }
          if (d < dmin) {
            dmin = d;
            target.copy(Worldnormal1);
          }
        }
      }
      for (let e0 = 0; e0 !== hullA.uniqueEdges.length; e0++) {
        quatA.vmult(hullA.uniqueEdges[e0], worldEdge0);
        for (let e1 = 0; e1 !== hullB.uniqueEdges.length; e1++) {
          quatB.vmult(hullB.uniqueEdges[e1], worldEdge1);
          worldEdge0.cross(worldEdge1, Cross);
          if (!Cross.almostZero()) {
            Cross.normalize();
            const dist = hullA.testSepAxis(Cross, hullB, posA, quatA, posB, quatB);
            if (dist === false) {
              return false;
            }
            if (dist < dmin) {
              dmin = dist;
              target.copy(Cross);
            }
          }
        }
      }
      posB.vsub(posA, deltaC);
      if (deltaC.dot(target) > 0) {
        target.negate(target);
      }
      return true;
    }
    /**
     * Test separating axis against two hulls. Both hulls are projected onto the axis and the overlap size is returned if there is one.
     * @return The overlap depth, or FALSE if no penetration.
     */
    testSepAxis(axis, hullB, posA, quatA, posB, quatB) {
      const hullA = this;
      _ConvexPolyhedron.project(hullA, axis, posA, quatA, maxminA);
      _ConvexPolyhedron.project(hullB, axis, posB, quatB, maxminB);
      const maxA = maxminA[0];
      const minA = maxminA[1];
      const maxB = maxminB[0];
      const minB = maxminB[1];
      if (maxA < minB || maxB < minA) {
        return false;
      }
      const d0 = maxA - minB;
      const d1 = maxB - minA;
      const depth = d0 < d1 ? d0 : d1;
      return depth;
    }
    /**
     * calculateLocalInertia
     */
    calculateLocalInertia(mass, target) {
      const aabbmax = new Vec3();
      const aabbmin = new Vec3();
      this.computeLocalAABB(aabbmin, aabbmax);
      const x = aabbmax.x - aabbmin.x;
      const y = aabbmax.y - aabbmin.y;
      const z = aabbmax.z - aabbmin.z;
      target.x = 1 / 12 * mass * (2 * y * 2 * y + 2 * z * 2 * z);
      target.y = 1 / 12 * mass * (2 * x * 2 * x + 2 * z * 2 * z);
      target.z = 1 / 12 * mass * (2 * y * 2 * y + 2 * x * 2 * x);
    }
    /**
     * @param face_i Index of the face
     */
    getPlaneConstantOfFace(face_i) {
      const f = this.faces[face_i];
      const n = this.faceNormals[face_i];
      const v = this.vertices[f[0]];
      const c2 = -n.dot(v);
      return c2;
    }
    /**
     * Clip a face against a hull.
     * @param worldVertsB1 An array of Vec3 with vertices in the world frame.
     * @param minDist Distance clamping
     * @param Array result Array to store resulting contact points in. Will be objects with properties: point, depth, normal. These are represented in world coordinates.
     */
    clipFaceAgainstHull(separatingNormal, posA, quatA, worldVertsB1, minDist, maxDist, result) {
      const faceANormalWS = new Vec3();
      const edge0 = new Vec3();
      const WorldEdge0 = new Vec3();
      const worldPlaneAnormal1 = new Vec3();
      const planeNormalWS1 = new Vec3();
      const worldA1 = new Vec3();
      const localPlaneNormal = new Vec3();
      const planeNormalWS = new Vec3();
      const hullA = this;
      const worldVertsB2 = [];
      const pVtxIn = worldVertsB1;
      const pVtxOut = worldVertsB2;
      let closestFaceA = -1;
      let dmin = Number.MAX_VALUE;
      for (let face = 0; face < hullA.faces.length; face++) {
        faceANormalWS.copy(hullA.faceNormals[face]);
        quatA.vmult(faceANormalWS, faceANormalWS);
        const d = faceANormalWS.dot(separatingNormal);
        if (d < dmin) {
          dmin = d;
          closestFaceA = face;
        }
      }
      if (closestFaceA < 0) {
        return;
      }
      const polyA = hullA.faces[closestFaceA];
      polyA.connectedFaces = [];
      for (let i = 0; i < hullA.faces.length; i++) {
        for (let j = 0; j < hullA.faces[i].length; j++) {
          if (
            /* Sharing a vertex*/
            polyA.indexOf(hullA.faces[i][j]) !== -1 && /* Not the one we are looking for connections from */
            i !== closestFaceA && /* Not already added */
            polyA.connectedFaces.indexOf(i) === -1
          ) {
            polyA.connectedFaces.push(i);
          }
        }
      }
      const numVerticesA = polyA.length;
      for (let i = 0; i < numVerticesA; i++) {
        const a2 = hullA.vertices[polyA[i]];
        const b2 = hullA.vertices[polyA[(i + 1) % numVerticesA]];
        a2.vsub(b2, edge0);
        WorldEdge0.copy(edge0);
        quatA.vmult(WorldEdge0, WorldEdge0);
        posA.vadd(WorldEdge0, WorldEdge0);
        worldPlaneAnormal1.copy(this.faceNormals[closestFaceA]);
        quatA.vmult(worldPlaneAnormal1, worldPlaneAnormal1);
        posA.vadd(worldPlaneAnormal1, worldPlaneAnormal1);
        WorldEdge0.cross(worldPlaneAnormal1, planeNormalWS1);
        planeNormalWS1.negate(planeNormalWS1);
        worldA1.copy(a2);
        quatA.vmult(worldA1, worldA1);
        posA.vadd(worldA1, worldA1);
        const otherFace = polyA.connectedFaces[i];
        localPlaneNormal.copy(this.faceNormals[otherFace]);
        const localPlaneEq2 = this.getPlaneConstantOfFace(otherFace);
        planeNormalWS.copy(localPlaneNormal);
        quatA.vmult(planeNormalWS, planeNormalWS);
        const planeEqWS2 = localPlaneEq2 - planeNormalWS.dot(posA);
        this.clipFaceAgainstPlane(pVtxIn, pVtxOut, planeNormalWS, planeEqWS2);
        while (pVtxIn.length) {
          pVtxIn.shift();
        }
        while (pVtxOut.length) {
          pVtxIn.push(pVtxOut.shift());
        }
      }
      localPlaneNormal.copy(this.faceNormals[closestFaceA]);
      const localPlaneEq = this.getPlaneConstantOfFace(closestFaceA);
      planeNormalWS.copy(localPlaneNormal);
      quatA.vmult(planeNormalWS, planeNormalWS);
      const planeEqWS = localPlaneEq - planeNormalWS.dot(posA);
      for (let i = 0; i < pVtxIn.length; i++) {
        let depth = planeNormalWS.dot(pVtxIn[i]) + planeEqWS;
        if (depth <= minDist) {
          console.log(`clamped: depth=${depth} to minDist=${minDist}`);
          depth = minDist;
        }
        if (depth <= maxDist) {
          const point = pVtxIn[i];
          if (depth <= 1e-6) {
            const p = {
              point,
              normal: planeNormalWS,
              depth
            };
            result.push(p);
          }
        }
      }
    }
    /**
     * Clip a face in a hull against the back of a plane.
     * @param planeConstant The constant in the mathematical plane equation
     */
    clipFaceAgainstPlane(inVertices, outVertices, planeNormal, planeConstant) {
      let n_dot_first;
      let n_dot_last;
      const numVerts = inVertices.length;
      if (numVerts < 2) {
        return outVertices;
      }
      let firstVertex = inVertices[inVertices.length - 1];
      let lastVertex = inVertices[0];
      n_dot_first = planeNormal.dot(firstVertex) + planeConstant;
      for (let vi = 0; vi < numVerts; vi++) {
        lastVertex = inVertices[vi];
        n_dot_last = planeNormal.dot(lastVertex) + planeConstant;
        if (n_dot_first < 0) {
          if (n_dot_last < 0) {
            const newv = new Vec3();
            newv.copy(lastVertex);
            outVertices.push(newv);
          } else {
            const newv = new Vec3();
            firstVertex.lerp(lastVertex, n_dot_first / (n_dot_first - n_dot_last), newv);
            outVertices.push(newv);
          }
        } else {
          if (n_dot_last < 0) {
            const newv = new Vec3();
            firstVertex.lerp(lastVertex, n_dot_first / (n_dot_first - n_dot_last), newv);
            outVertices.push(newv);
            outVertices.push(lastVertex);
          }
        }
        firstVertex = lastVertex;
        n_dot_first = n_dot_last;
      }
      return outVertices;
    }
    /**
     * Updates `.worldVertices` and sets `.worldVerticesNeedsUpdate` to false.
     */
    computeWorldVertices(position, quat) {
      while (this.worldVertices.length < this.vertices.length) {
        this.worldVertices.push(new Vec3());
      }
      const verts = this.vertices;
      const worldVerts = this.worldVertices;
      for (let i = 0; i !== this.vertices.length; i++) {
        quat.vmult(verts[i], worldVerts[i]);
        position.vadd(worldVerts[i], worldVerts[i]);
      }
      this.worldVerticesNeedsUpdate = false;
    }
    computeLocalAABB(aabbmin, aabbmax) {
      const vertices = this.vertices;
      aabbmin.set(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
      aabbmax.set(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      for (let i = 0; i < this.vertices.length; i++) {
        const v = vertices[i];
        if (v.x < aabbmin.x) {
          aabbmin.x = v.x;
        } else if (v.x > aabbmax.x) {
          aabbmax.x = v.x;
        }
        if (v.y < aabbmin.y) {
          aabbmin.y = v.y;
        } else if (v.y > aabbmax.y) {
          aabbmax.y = v.y;
        }
        if (v.z < aabbmin.z) {
          aabbmin.z = v.z;
        } else if (v.z > aabbmax.z) {
          aabbmax.z = v.z;
        }
      }
    }
    /**
     * Updates `worldVertices` and sets `worldVerticesNeedsUpdate` to false.
     */
    computeWorldFaceNormals(quat) {
      const N = this.faceNormals.length;
      while (this.worldFaceNormals.length < N) {
        this.worldFaceNormals.push(new Vec3());
      }
      const normals = this.faceNormals;
      const worldNormals = this.worldFaceNormals;
      for (let i = 0; i !== N; i++) {
        quat.vmult(normals[i], worldNormals[i]);
      }
      this.worldFaceNormalsNeedsUpdate = false;
    }
    /**
     * updateBoundingSphereRadius
     */
    updateBoundingSphereRadius() {
      let max2 = 0;
      const verts = this.vertices;
      for (let i = 0; i !== verts.length; i++) {
        const norm2 = verts[i].lengthSquared();
        if (norm2 > max2) {
          max2 = norm2;
        }
      }
      this.boundingSphereRadius = Math.sqrt(max2);
    }
    /**
     * calculateWorldAABB
     */
    calculateWorldAABB(pos, quat, min, max) {
      const verts = this.vertices;
      let minx;
      let miny;
      let minz;
      let maxx;
      let maxy;
      let maxz;
      let tempWorldVertex = new Vec3();
      for (let i = 0; i < verts.length; i++) {
        tempWorldVertex.copy(verts[i]);
        quat.vmult(tempWorldVertex, tempWorldVertex);
        pos.vadd(tempWorldVertex, tempWorldVertex);
        const v = tempWorldVertex;
        if (minx === void 0 || v.x < minx) {
          minx = v.x;
        }
        if (maxx === void 0 || v.x > maxx) {
          maxx = v.x;
        }
        if (miny === void 0 || v.y < miny) {
          miny = v.y;
        }
        if (maxy === void 0 || v.y > maxy) {
          maxy = v.y;
        }
        if (minz === void 0 || v.z < minz) {
          minz = v.z;
        }
        if (maxz === void 0 || v.z > maxz) {
          maxz = v.z;
        }
      }
      min.set(minx, miny, minz);
      max.set(maxx, maxy, maxz);
    }
    /**
     * Get approximate convex volume
     */
    volume() {
      return 4 * Math.PI * this.boundingSphereRadius / 3;
    }
    /**
     * Get an average of all the vertices positions
     */
    getAveragePointLocal(target) {
      if (target === void 0) {
        target = new Vec3();
      }
      const verts = this.vertices;
      for (let i = 0; i < verts.length; i++) {
        target.vadd(verts[i], target);
      }
      target.scale(1 / verts.length, target);
      return target;
    }
    /**
     * Transform all local points. Will change the .vertices
     */
    transformAllPoints(offset, quat) {
      const n = this.vertices.length;
      const verts = this.vertices;
      if (quat) {
        for (let i = 0; i < n; i++) {
          const v = verts[i];
          quat.vmult(v, v);
        }
        for (let i = 0; i < this.faceNormals.length; i++) {
          const v = this.faceNormals[i];
          quat.vmult(v, v);
        }
      }
      if (offset) {
        for (let i = 0; i < n; i++) {
          const v = verts[i];
          v.vadd(offset, v);
        }
      }
    }
    /**
     * Checks whether p is inside the polyhedra. Must be in local coords.
     * The point lies outside of the convex hull of the other points if and only if the direction
     * of all the vectors from it to those other points are on less than one half of a sphere around it.
     * @param p A point given in local coordinates
     */
    pointIsInside(p) {
      const verts = this.vertices;
      const faces = this.faces;
      const normals = this.faceNormals;
      const positiveResult = null;
      const pointInside = new Vec3();
      this.getAveragePointLocal(pointInside);
      for (let i = 0; i < this.faces.length; i++) {
        let n = normals[i];
        const v = verts[faces[i][0]];
        const vToP = new Vec3();
        p.vsub(v, vToP);
        const r1 = n.dot(vToP);
        const vToPointInside = new Vec3();
        pointInside.vsub(v, vToPointInside);
        const r2 = n.dot(vToPointInside);
        if (r1 < 0 && r2 > 0 || r1 > 0 && r2 < 0) {
          return false;
        }
      }
      return positiveResult ? 1 : -1;
    }
    /**
     * Get max and min dot product of a convex hull at position (pos,quat) projected onto an axis.
     * Results are saved in the array maxmin.
     * @param result result[0] and result[1] will be set to maximum and minimum, respectively.
     */
    static project(shape, axis, pos, quat, result) {
      const n = shape.vertices.length;
      project_worldVertex;
      const localAxis = project_localAxis;
      let max = 0;
      let min = 0;
      const localOrigin = project_localOrigin;
      const vs = shape.vertices;
      localOrigin.setZero();
      Transform.vectorToLocalFrame(pos, quat, axis, localAxis);
      Transform.pointToLocalFrame(pos, quat, localOrigin, localOrigin);
      const add = localOrigin.dot(localAxis);
      min = max = vs[0].dot(localAxis);
      for (let i = 1; i < n; i++) {
        const val = vs[i].dot(localAxis);
        if (val > max) {
          max = val;
        }
        if (val < min) {
          min = val;
        }
      }
      min -= add;
      max -= add;
      if (min > max) {
        const temp = min;
        min = max;
        max = temp;
      }
      result[0] = max;
      result[1] = min;
    }
  };
  var maxminA = [];
  var maxminB = [];
  var project_worldVertex = new Vec3();
  var project_localAxis = new Vec3();
  var project_localOrigin = new Vec3();
  var Box = class _Box extends Shape {
    /**
     * The half extents of the box.
     */
    /**
     * Used by the contact generator to make contacts with other convex polyhedra for example.
     */
    constructor(halfExtents) {
      super({
        type: Shape.types.BOX
      });
      this.halfExtents = halfExtents;
      this.convexPolyhedronRepresentation = null;
      this.updateConvexPolyhedronRepresentation();
      this.updateBoundingSphereRadius();
    }
    /**
     * Updates the local convex polyhedron representation used for some collisions.
     */
    updateConvexPolyhedronRepresentation() {
      const sx = this.halfExtents.x;
      const sy = this.halfExtents.y;
      const sz = this.halfExtents.z;
      const V = Vec3;
      const vertices = [new V(-sx, -sy, -sz), new V(sx, -sy, -sz), new V(sx, sy, -sz), new V(-sx, sy, -sz), new V(-sx, -sy, sz), new V(sx, -sy, sz), new V(sx, sy, sz), new V(-sx, sy, sz)];
      const faces = [
        [3, 2, 1, 0],
        // -z
        [4, 5, 6, 7],
        // +z
        [5, 4, 0, 1],
        // -y
        [2, 3, 7, 6],
        // +y
        [0, 4, 7, 3],
        // -x
        [1, 2, 6, 5]
        // +x
      ];
      const axes = [new V(0, 0, 1), new V(0, 1, 0), new V(1, 0, 0)];
      const h = new ConvexPolyhedron({
        vertices,
        faces,
        axes
      });
      this.convexPolyhedronRepresentation = h;
      h.material = this.material;
    }
    /**
     * Calculate the inertia of the box.
     */
    calculateLocalInertia(mass, target) {
      if (target === void 0) {
        target = new Vec3();
      }
      _Box.calculateInertia(this.halfExtents, mass, target);
      return target;
    }
    static calculateInertia(halfExtents, mass, target) {
      const e = halfExtents;
      target.x = 1 / 12 * mass * (2 * e.y * 2 * e.y + 2 * e.z * 2 * e.z);
      target.y = 1 / 12 * mass * (2 * e.x * 2 * e.x + 2 * e.z * 2 * e.z);
      target.z = 1 / 12 * mass * (2 * e.y * 2 * e.y + 2 * e.x * 2 * e.x);
    }
    /**
     * Get the box 6 side normals
     * @param sixTargetVectors An array of 6 vectors, to store the resulting side normals in.
     * @param quat Orientation to apply to the normal vectors. If not provided, the vectors will be in respect to the local frame.
     */
    getSideNormals(sixTargetVectors, quat) {
      const sides = sixTargetVectors;
      const ex = this.halfExtents;
      sides[0].set(ex.x, 0, 0);
      sides[1].set(0, ex.y, 0);
      sides[2].set(0, 0, ex.z);
      sides[3].set(-ex.x, 0, 0);
      sides[4].set(0, -ex.y, 0);
      sides[5].set(0, 0, -ex.z);
      if (quat !== void 0) {
        for (let i = 0; i !== sides.length; i++) {
          quat.vmult(sides[i], sides[i]);
        }
      }
      return sides;
    }
    /**
     * Returns the volume of the box.
     */
    volume() {
      return 8 * this.halfExtents.x * this.halfExtents.y * this.halfExtents.z;
    }
    /**
     * updateBoundingSphereRadius
     */
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = this.halfExtents.length();
    }
    /**
     * forEachWorldCorner
     */
    forEachWorldCorner(pos, quat, callback) {
      const e = this.halfExtents;
      const corners = [[e.x, e.y, e.z], [-e.x, e.y, e.z], [-e.x, -e.y, e.z], [-e.x, -e.y, -e.z], [e.x, -e.y, -e.z], [e.x, e.y, -e.z], [-e.x, e.y, -e.z], [e.x, -e.y, e.z]];
      for (let i = 0; i < corners.length; i++) {
        worldCornerTempPos.set(corners[i][0], corners[i][1], corners[i][2]);
        quat.vmult(worldCornerTempPos, worldCornerTempPos);
        pos.vadd(worldCornerTempPos, worldCornerTempPos);
        callback(worldCornerTempPos.x, worldCornerTempPos.y, worldCornerTempPos.z);
      }
    }
    /**
     * calculateWorldAABB
     */
    calculateWorldAABB(pos, quat, min, max) {
      const e = this.halfExtents;
      worldCornersTemp[0].set(e.x, e.y, e.z);
      worldCornersTemp[1].set(-e.x, e.y, e.z);
      worldCornersTemp[2].set(-e.x, -e.y, e.z);
      worldCornersTemp[3].set(-e.x, -e.y, -e.z);
      worldCornersTemp[4].set(e.x, -e.y, -e.z);
      worldCornersTemp[5].set(e.x, e.y, -e.z);
      worldCornersTemp[6].set(-e.x, e.y, -e.z);
      worldCornersTemp[7].set(e.x, -e.y, e.z);
      const wc = worldCornersTemp[0];
      quat.vmult(wc, wc);
      pos.vadd(wc, wc);
      max.copy(wc);
      min.copy(wc);
      for (let i = 1; i < 8; i++) {
        const wc2 = worldCornersTemp[i];
        quat.vmult(wc2, wc2);
        pos.vadd(wc2, wc2);
        const x = wc2.x;
        const y = wc2.y;
        const z = wc2.z;
        if (x > max.x) {
          max.x = x;
        }
        if (y > max.y) {
          max.y = y;
        }
        if (z > max.z) {
          max.z = z;
        }
        if (x < min.x) {
          min.x = x;
        }
        if (y < min.y) {
          min.y = y;
        }
        if (z < min.z) {
          min.z = z;
        }
      }
    }
  };
  var worldCornerTempPos = new Vec3();
  var worldCornersTemp = [new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3()];
  var BODY_TYPES = {
    /** DYNAMIC */
    DYNAMIC: 1,
    /** STATIC */
    STATIC: 2,
    /** KINEMATIC */
    KINEMATIC: 4
  };
  var BODY_SLEEP_STATES = {
    /** AWAKE */
    AWAKE: 0,
    /** SLEEPY */
    SLEEPY: 1,
    /** SLEEPING */
    SLEEPING: 2
  };
  var Body = class _Body extends EventTarget {
    /**
     * Dispatched after two bodies collide. This event is dispatched on each
     * of the two bodies involved in the collision.
     * @event collide
     * @param body The body that was involved in the collision.
     * @param contact The details of the collision.
     */
    /**
     * A dynamic body is fully simulated. Can be moved manually by the user, but normally they move according to forces. A dynamic body can collide with all body types. A dynamic body always has finite, non-zero mass.
     */
    /**
     * A static body does not move during simulation and behaves as if it has infinite mass. Static bodies can be moved manually by setting the position of the body. The velocity of a static body is always zero. Static bodies do not collide with other static or kinematic bodies.
     */
    /**
     * A kinematic body moves under simulation according to its velocity. They do not respond to forces. They can be moved manually, but normally a kinematic body is moved by setting its velocity. A kinematic body behaves as if it has infinite mass. Kinematic bodies do not collide with other static or kinematic bodies.
     */
    /**
     * AWAKE
     */
    /**
     * SLEEPY
     */
    /**
     * SLEEPING
     */
    /**
     * Dispatched after a sleeping body has woken up.
     * @event wakeup
     */
    /**
     * Dispatched after a body has gone in to the sleepy state.
     * @event sleepy
     */
    /**
     * Dispatched after a body has fallen asleep.
     * @event sleep
     */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      super();
      this.id = _Body.idCounter++;
      this.index = -1;
      this.world = null;
      this.vlambda = new Vec3();
      this.collisionFilterGroup = typeof options.collisionFilterGroup === "number" ? options.collisionFilterGroup : 1;
      this.collisionFilterMask = typeof options.collisionFilterMask === "number" ? options.collisionFilterMask : -1;
      this.collisionResponse = typeof options.collisionResponse === "boolean" ? options.collisionResponse : true;
      this.position = new Vec3();
      this.previousPosition = new Vec3();
      this.interpolatedPosition = new Vec3();
      this.initPosition = new Vec3();
      if (options.position) {
        this.position.copy(options.position);
        this.previousPosition.copy(options.position);
        this.interpolatedPosition.copy(options.position);
        this.initPosition.copy(options.position);
      }
      this.velocity = new Vec3();
      if (options.velocity) {
        this.velocity.copy(options.velocity);
      }
      this.initVelocity = new Vec3();
      this.force = new Vec3();
      const mass = typeof options.mass === "number" ? options.mass : 0;
      this.mass = mass;
      this.invMass = mass > 0 ? 1 / mass : 0;
      this.material = options.material || null;
      this.linearDamping = typeof options.linearDamping === "number" ? options.linearDamping : 0.01;
      this.type = mass <= 0 ? _Body.STATIC : _Body.DYNAMIC;
      if (typeof options.type === typeof _Body.STATIC) {
        this.type = options.type;
      }
      this.allowSleep = typeof options.allowSleep !== "undefined" ? options.allowSleep : true;
      this.sleepState = _Body.AWAKE;
      this.sleepSpeedLimit = typeof options.sleepSpeedLimit !== "undefined" ? options.sleepSpeedLimit : 0.1;
      this.sleepTimeLimit = typeof options.sleepTimeLimit !== "undefined" ? options.sleepTimeLimit : 1;
      this.timeLastSleepy = 0;
      this.wakeUpAfterNarrowphase = false;
      this.torque = new Vec3();
      this.quaternion = new Quaternion();
      this.initQuaternion = new Quaternion();
      this.previousQuaternion = new Quaternion();
      this.interpolatedQuaternion = new Quaternion();
      if (options.quaternion) {
        this.quaternion.copy(options.quaternion);
        this.initQuaternion.copy(options.quaternion);
        this.previousQuaternion.copy(options.quaternion);
        this.interpolatedQuaternion.copy(options.quaternion);
      }
      this.angularVelocity = new Vec3();
      if (options.angularVelocity) {
        this.angularVelocity.copy(options.angularVelocity);
      }
      this.initAngularVelocity = new Vec3();
      this.shapes = [];
      this.shapeOffsets = [];
      this.shapeOrientations = [];
      this.inertia = new Vec3();
      this.invInertia = new Vec3();
      this.invInertiaWorld = new Mat3();
      this.invMassSolve = 0;
      this.invInertiaSolve = new Vec3();
      this.invInertiaWorldSolve = new Mat3();
      this.fixedRotation = typeof options.fixedRotation !== "undefined" ? options.fixedRotation : false;
      this.angularDamping = typeof options.angularDamping !== "undefined" ? options.angularDamping : 0.01;
      this.linearFactor = new Vec3(1, 1, 1);
      if (options.linearFactor) {
        this.linearFactor.copy(options.linearFactor);
      }
      this.angularFactor = new Vec3(1, 1, 1);
      if (options.angularFactor) {
        this.angularFactor.copy(options.angularFactor);
      }
      this.aabb = new AABB();
      this.aabbNeedsUpdate = true;
      this.boundingRadius = 0;
      this.wlambda = new Vec3();
      this.isTrigger = Boolean(options.isTrigger);
      if (options.shape) {
        this.addShape(options.shape);
      }
      this.updateMassProperties();
    }
    /**
     * Wake the body up.
     */
    wakeUp() {
      const prevState = this.sleepState;
      this.sleepState = _Body.AWAKE;
      this.wakeUpAfterNarrowphase = false;
      if (prevState === _Body.SLEEPING) {
        this.dispatchEvent(_Body.wakeupEvent);
      }
    }
    /**
     * Force body sleep
     */
    sleep() {
      this.sleepState = _Body.SLEEPING;
      this.velocity.set(0, 0, 0);
      this.angularVelocity.set(0, 0, 0);
      this.wakeUpAfterNarrowphase = false;
    }
    /**
     * Called every timestep to update internal sleep timer and change sleep state if needed.
     * @param time The world time in seconds
     */
    sleepTick(time) {
      if (this.allowSleep) {
        const sleepState = this.sleepState;
        const speedSquared = this.velocity.lengthSquared() + this.angularVelocity.lengthSquared();
        const speedLimitSquared = this.sleepSpeedLimit ** 2;
        if (sleepState === _Body.AWAKE && speedSquared < speedLimitSquared) {
          this.sleepState = _Body.SLEEPY;
          this.timeLastSleepy = time;
          this.dispatchEvent(_Body.sleepyEvent);
        } else if (sleepState === _Body.SLEEPY && speedSquared > speedLimitSquared) {
          this.wakeUp();
        } else if (sleepState === _Body.SLEEPY && time - this.timeLastSleepy > this.sleepTimeLimit) {
          this.sleep();
          this.dispatchEvent(_Body.sleepEvent);
        }
      }
    }
    /**
     * If the body is sleeping, it should be immovable / have infinite mass during solve. We solve it by having a separate "solve mass".
     */
    updateSolveMassProperties() {
      if (this.sleepState === _Body.SLEEPING || this.type === _Body.KINEMATIC) {
        this.invMassSolve = 0;
        this.invInertiaSolve.setZero();
        this.invInertiaWorldSolve.setZero();
      } else {
        this.invMassSolve = this.invMass;
        this.invInertiaSolve.copy(this.invInertia);
        this.invInertiaWorldSolve.copy(this.invInertiaWorld);
      }
    }
    /**
     * Convert a world point to local body frame.
     */
    pointToLocalFrame(worldPoint, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      worldPoint.vsub(this.position, result);
      this.quaternion.conjugate().vmult(result, result);
      return result;
    }
    /**
     * Convert a world vector to local body frame.
     */
    vectorToLocalFrame(worldVector, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      this.quaternion.conjugate().vmult(worldVector, result);
      return result;
    }
    /**
     * Convert a local body point to world frame.
     */
    pointToWorldFrame(localPoint, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      this.quaternion.vmult(localPoint, result);
      result.vadd(this.position, result);
      return result;
    }
    /**
     * Convert a local body point to world frame.
     */
    vectorToWorldFrame(localVector, result) {
      if (result === void 0) {
        result = new Vec3();
      }
      this.quaternion.vmult(localVector, result);
      return result;
    }
    /**
     * Add a shape to the body with a local offset and orientation.
     * @return The body object, for chainability.
     */
    addShape(shape, _offset, _orientation) {
      const offset = new Vec3();
      const orientation = new Quaternion();
      if (_offset) {
        offset.copy(_offset);
      }
      if (_orientation) {
        orientation.copy(_orientation);
      }
      this.shapes.push(shape);
      this.shapeOffsets.push(offset);
      this.shapeOrientations.push(orientation);
      this.updateMassProperties();
      this.updateBoundingRadius();
      this.aabbNeedsUpdate = true;
      shape.body = this;
      return this;
    }
    /**
     * Remove a shape from the body.
     * @return The body object, for chainability.
     */
    removeShape(shape) {
      const index = this.shapes.indexOf(shape);
      if (index === -1) {
        console.warn("Shape does not belong to the body");
        return this;
      }
      this.shapes.splice(index, 1);
      this.shapeOffsets.splice(index, 1);
      this.shapeOrientations.splice(index, 1);
      this.updateMassProperties();
      this.updateBoundingRadius();
      this.aabbNeedsUpdate = true;
      shape.body = null;
      return this;
    }
    /**
     * Update the bounding radius of the body. Should be done if any of the shapes are changed.
     */
    updateBoundingRadius() {
      const shapes = this.shapes;
      const shapeOffsets = this.shapeOffsets;
      const N = shapes.length;
      let radius = 0;
      for (let i = 0; i !== N; i++) {
        const shape = shapes[i];
        shape.updateBoundingSphereRadius();
        const offset = shapeOffsets[i].length();
        const r = shape.boundingSphereRadius;
        if (offset + r > radius) {
          radius = offset + r;
        }
      }
      this.boundingRadius = radius;
    }
    /**
     * Updates the .aabb
     */
    updateAABB() {
      const shapes = this.shapes;
      const shapeOffsets = this.shapeOffsets;
      const shapeOrientations = this.shapeOrientations;
      const N = shapes.length;
      const offset = tmpVec;
      const orientation = tmpQuat;
      const bodyQuat = this.quaternion;
      const aabb = this.aabb;
      const shapeAABB = updateAABB_shapeAABB;
      for (let i = 0; i !== N; i++) {
        const shape = shapes[i];
        bodyQuat.vmult(shapeOffsets[i], offset);
        offset.vadd(this.position, offset);
        bodyQuat.mult(shapeOrientations[i], orientation);
        shape.calculateWorldAABB(offset, orientation, shapeAABB.lowerBound, shapeAABB.upperBound);
        if (i === 0) {
          aabb.copy(shapeAABB);
        } else {
          aabb.extend(shapeAABB);
        }
      }
      this.aabbNeedsUpdate = false;
    }
    /**
     * Update `.inertiaWorld` and `.invInertiaWorld`
     */
    updateInertiaWorld(force) {
      const I = this.invInertia;
      if (I.x === I.y && I.y === I.z && !force) ;
      else {
        const m1 = uiw_m1;
        const m2 = uiw_m2;
        uiw_m3;
        m1.setRotationFromQuaternion(this.quaternion);
        m1.transpose(m2);
        m1.scale(I, m1);
        m1.mmult(m2, this.invInertiaWorld);
      }
    }
    /**
     * Apply force to a point of the body. This could for example be a point on the Body surface.
     * Applying force this way will add to Body.force and Body.torque.
     * @param force The amount of force to add.
     * @param relativePoint A point relative to the center of mass to apply the force on.
     */
    applyForce(force, relativePoint) {
      if (relativePoint === void 0) {
        relativePoint = new Vec3();
      }
      if (this.type !== _Body.DYNAMIC) {
        return;
      }
      if (this.sleepState === _Body.SLEEPING) {
        this.wakeUp();
      }
      const rotForce = Body_applyForce_rotForce;
      relativePoint.cross(force, rotForce);
      this.force.vadd(force, this.force);
      this.torque.vadd(rotForce, this.torque);
    }
    /**
     * Apply force to a local point in the body.
     * @param force The force vector to apply, defined locally in the body frame.
     * @param localPoint A local point in the body to apply the force on.
     */
    applyLocalForce(localForce, localPoint) {
      if (localPoint === void 0) {
        localPoint = new Vec3();
      }
      if (this.type !== _Body.DYNAMIC) {
        return;
      }
      const worldForce = Body_applyLocalForce_worldForce;
      const relativePointWorld = Body_applyLocalForce_relativePointWorld;
      this.vectorToWorldFrame(localForce, worldForce);
      this.vectorToWorldFrame(localPoint, relativePointWorld);
      this.applyForce(worldForce, relativePointWorld);
    }
    /**
     * Apply torque to the body.
     * @param torque The amount of torque to add.
     */
    applyTorque(torque2) {
      if (this.type !== _Body.DYNAMIC) {
        return;
      }
      if (this.sleepState === _Body.SLEEPING) {
        this.wakeUp();
      }
      this.torque.vadd(torque2, this.torque);
    }
    /**
     * Apply impulse to a point of the body. This could for example be a point on the Body surface.
     * An impulse is a force added to a body during a short period of time (impulse = force * time).
     * Impulses will be added to Body.velocity and Body.angularVelocity.
     * @param impulse The amount of impulse to add.
     * @param relativePoint A point relative to the center of mass to apply the force on.
     */
    applyImpulse(impulse, relativePoint) {
      if (relativePoint === void 0) {
        relativePoint = new Vec3();
      }
      if (this.type !== _Body.DYNAMIC) {
        return;
      }
      if (this.sleepState === _Body.SLEEPING) {
        this.wakeUp();
      }
      const r = relativePoint;
      const velo = Body_applyImpulse_velo;
      velo.copy(impulse);
      velo.scale(this.invMass, velo);
      this.velocity.vadd(velo, this.velocity);
      const rotVelo = Body_applyImpulse_rotVelo;
      r.cross(impulse, rotVelo);
      this.invInertiaWorld.vmult(rotVelo, rotVelo);
      this.angularVelocity.vadd(rotVelo, this.angularVelocity);
    }
    /**
     * Apply locally-defined impulse to a local point in the body.
     * @param force The force vector to apply, defined locally in the body frame.
     * @param localPoint A local point in the body to apply the force on.
     */
    applyLocalImpulse(localImpulse, localPoint) {
      if (localPoint === void 0) {
        localPoint = new Vec3();
      }
      if (this.type !== _Body.DYNAMIC) {
        return;
      }
      const worldImpulse = Body_applyLocalImpulse_worldImpulse;
      const relativePointWorld = Body_applyLocalImpulse_relativePoint;
      this.vectorToWorldFrame(localImpulse, worldImpulse);
      this.vectorToWorldFrame(localPoint, relativePointWorld);
      this.applyImpulse(worldImpulse, relativePointWorld);
    }
    /**
     * Should be called whenever you change the body shape or mass.
     */
    updateMassProperties() {
      const halfExtents = Body_updateMassProperties_halfExtents;
      this.invMass = this.mass > 0 ? 1 / this.mass : 0;
      const I = this.inertia;
      const fixed = this.fixedRotation;
      this.updateAABB();
      halfExtents.set((this.aabb.upperBound.x - this.aabb.lowerBound.x) / 2, (this.aabb.upperBound.y - this.aabb.lowerBound.y) / 2, (this.aabb.upperBound.z - this.aabb.lowerBound.z) / 2);
      Box.calculateInertia(halfExtents, this.mass, I);
      this.invInertia.set(I.x > 0 && !fixed ? 1 / I.x : 0, I.y > 0 && !fixed ? 1 / I.y : 0, I.z > 0 && !fixed ? 1 / I.z : 0);
      this.updateInertiaWorld(true);
    }
    /**
     * Get world velocity of a point in the body.
     * @param worldPoint
     * @param result
     * @return The result vector.
     */
    getVelocityAtWorldPoint(worldPoint, result) {
      const r = new Vec3();
      worldPoint.vsub(this.position, r);
      this.angularVelocity.cross(r, result);
      this.velocity.vadd(result, result);
      return result;
    }
    /**
     * Move the body forward in time.
     * @param dt Time step
     * @param quatNormalize Set to true to normalize the body quaternion
     * @param quatNormalizeFast If the quaternion should be normalized using "fast" quaternion normalization
     */
    integrate(dt, quatNormalize, quatNormalizeFast) {
      this.previousPosition.copy(this.position);
      this.previousQuaternion.copy(this.quaternion);
      if (!(this.type === _Body.DYNAMIC || this.type === _Body.KINEMATIC) || this.sleepState === _Body.SLEEPING) {
        return;
      }
      const velo = this.velocity;
      const angularVelo = this.angularVelocity;
      const pos = this.position;
      const force = this.force;
      const torque2 = this.torque;
      const quat = this.quaternion;
      const invMass = this.invMass;
      const invInertia = this.invInertiaWorld;
      const linearFactor = this.linearFactor;
      const iMdt = invMass * dt;
      velo.x += force.x * iMdt * linearFactor.x;
      velo.y += force.y * iMdt * linearFactor.y;
      velo.z += force.z * iMdt * linearFactor.z;
      const e = invInertia.elements;
      const angularFactor = this.angularFactor;
      const tx = torque2.x * angularFactor.x;
      const ty = torque2.y * angularFactor.y;
      const tz = torque2.z * angularFactor.z;
      angularVelo.x += dt * (e[0] * tx + e[1] * ty + e[2] * tz);
      angularVelo.y += dt * (e[3] * tx + e[4] * ty + e[5] * tz);
      angularVelo.z += dt * (e[6] * tx + e[7] * ty + e[8] * tz);
      pos.x += velo.x * dt;
      pos.y += velo.y * dt;
      pos.z += velo.z * dt;
      quat.integrate(this.angularVelocity, dt, this.angularFactor, quat);
      if (quatNormalize) {
        if (quatNormalizeFast) {
          quat.normalizeFast();
        } else {
          quat.normalize();
        }
      }
      this.aabbNeedsUpdate = true;
      this.updateInertiaWorld();
    }
  };
  Body.idCounter = 0;
  Body.COLLIDE_EVENT_NAME = "collide";
  Body.DYNAMIC = BODY_TYPES.DYNAMIC;
  Body.STATIC = BODY_TYPES.STATIC;
  Body.KINEMATIC = BODY_TYPES.KINEMATIC;
  Body.AWAKE = BODY_SLEEP_STATES.AWAKE;
  Body.SLEEPY = BODY_SLEEP_STATES.SLEEPY;
  Body.SLEEPING = BODY_SLEEP_STATES.SLEEPING;
  Body.wakeupEvent = {
    type: "wakeup"
  };
  Body.sleepyEvent = {
    type: "sleepy"
  };
  Body.sleepEvent = {
    type: "sleep"
  };
  var tmpVec = new Vec3();
  var tmpQuat = new Quaternion();
  var updateAABB_shapeAABB = new AABB();
  var uiw_m1 = new Mat3();
  var uiw_m2 = new Mat3();
  var uiw_m3 = new Mat3();
  var Body_applyForce_rotForce = new Vec3();
  var Body_applyLocalForce_worldForce = new Vec3();
  var Body_applyLocalForce_relativePointWorld = new Vec3();
  var Body_applyImpulse_velo = new Vec3();
  var Body_applyImpulse_rotVelo = new Vec3();
  var Body_applyLocalImpulse_worldImpulse = new Vec3();
  var Body_applyLocalImpulse_relativePoint = new Vec3();
  var Body_updateMassProperties_halfExtents = new Vec3();
  var Broadphase = class {
    /**
     * The world to search for collisions in.
     */
    /**
     * If set to true, the broadphase uses bounding boxes for intersection tests, else it uses bounding spheres.
     */
    /**
     * Set to true if the objects in the world moved.
     */
    constructor() {
      this.world = null;
      this.useBoundingBoxes = false;
      this.dirty = true;
    }
    /**
     * Get the collision pairs from the world
     * @param world The world to search in
     * @param p1 Empty array to be filled with body objects
     * @param p2 Empty array to be filled with body objects
     */
    collisionPairs(world, p1, p2) {
      throw new Error("collisionPairs not implemented for this BroadPhase class!");
    }
    /**
     * Check if a body pair needs to be intersection tested at all.
     */
    needBroadphaseCollision(bodyA, bodyB) {
      if ((bodyA.collisionFilterGroup & bodyB.collisionFilterMask) === 0 || (bodyB.collisionFilterGroup & bodyA.collisionFilterMask) === 0) {
        return false;
      }
      if (((bodyA.type & Body.STATIC) !== 0 || bodyA.sleepState === Body.SLEEPING) && ((bodyB.type & Body.STATIC) !== 0 || bodyB.sleepState === Body.SLEEPING)) {
        return false;
      }
      return true;
    }
    /**
     * Check if the bounding volumes of two bodies intersect.
     */
    intersectionTest(bodyA, bodyB, pairs1, pairs2) {
      if (this.useBoundingBoxes) {
        this.doBoundingBoxBroadphase(bodyA, bodyB, pairs1, pairs2);
      } else {
        this.doBoundingSphereBroadphase(bodyA, bodyB, pairs1, pairs2);
      }
    }
    /**
     * Check if the bounding spheres of two bodies are intersecting.
     * @param pairs1 bodyA is appended to this array if intersection
     * @param pairs2 bodyB is appended to this array if intersection
     */
    doBoundingSphereBroadphase(bodyA, bodyB, pairs1, pairs2) {
      const r = Broadphase_collisionPairs_r;
      bodyB.position.vsub(bodyA.position, r);
      const boundingRadiusSum2 = (bodyA.boundingRadius + bodyB.boundingRadius) ** 2;
      const norm2 = r.lengthSquared();
      if (norm2 < boundingRadiusSum2) {
        pairs1.push(bodyA);
        pairs2.push(bodyB);
      }
    }
    /**
     * Check if the bounding boxes of two bodies are intersecting.
     */
    doBoundingBoxBroadphase(bodyA, bodyB, pairs1, pairs2) {
      if (bodyA.aabbNeedsUpdate) {
        bodyA.updateAABB();
      }
      if (bodyB.aabbNeedsUpdate) {
        bodyB.updateAABB();
      }
      if (bodyA.aabb.overlaps(bodyB.aabb)) {
        pairs1.push(bodyA);
        pairs2.push(bodyB);
      }
    }
    /**
     * Removes duplicate pairs from the pair arrays.
     */
    makePairsUnique(pairs1, pairs2) {
      const t = Broadphase_makePairsUnique_temp;
      const p1 = Broadphase_makePairsUnique_p1;
      const p2 = Broadphase_makePairsUnique_p2;
      const N = pairs1.length;
      for (let i = 0; i !== N; i++) {
        p1[i] = pairs1[i];
        p2[i] = pairs2[i];
      }
      pairs1.length = 0;
      pairs2.length = 0;
      for (let i = 0; i !== N; i++) {
        const id1 = p1[i].id;
        const id2 = p2[i].id;
        const key = id1 < id2 ? `${id1},${id2}` : `${id2},${id1}`;
        t[key] = i;
        t.keys.push(key);
      }
      for (let i = 0; i !== t.keys.length; i++) {
        const key = t.keys.pop();
        const pairIndex = t[key];
        pairs1.push(p1[pairIndex]);
        pairs2.push(p2[pairIndex]);
        delete t[key];
      }
    }
    /**
     * To be implemented by subcasses
     */
    setWorld(world) {
    }
    /**
     * Check if the bounding spheres of two bodies overlap.
     */
    static boundingSphereCheck(bodyA, bodyB) {
      const dist = new Vec3();
      bodyA.position.vsub(bodyB.position, dist);
      const sa = bodyA.shapes[0];
      const sb = bodyB.shapes[0];
      return Math.pow(sa.boundingSphereRadius + sb.boundingSphereRadius, 2) > dist.lengthSquared();
    }
    /**
     * Returns all the bodies within the AABB.
     */
    aabbQuery(world, aabb, result) {
      console.warn(".aabbQuery is not implemented in this Broadphase subclass.");
      return [];
    }
  };
  var Broadphase_collisionPairs_r = new Vec3();
  new Vec3();
  new Quaternion();
  new Vec3();
  var Broadphase_makePairsUnique_temp = {
    keys: []
  };
  var Broadphase_makePairsUnique_p1 = [];
  var Broadphase_makePairsUnique_p2 = [];
  new Vec3();
  var GridBroadphase = class extends Broadphase {
    /**
     * Number of boxes along x
     */
    /**
     * Number of boxes along y
     */
    /**
     * Number of boxes along z
     */
    /**
     * aabbMin
     */
    /**
     * aabbMax
     */
    /**
     * bins
     */
    /**
     * binLengths
     */
    /**
     * @param nx Number of boxes along x.
     * @param ny Number of boxes along y.
     * @param nz Number of boxes along z.
     */
    constructor(aabbMin, aabbMax, nx, ny, nz) {
      if (aabbMin === void 0) {
        aabbMin = new Vec3(100, 100, 100);
      }
      if (aabbMax === void 0) {
        aabbMax = new Vec3(-100, -100, -100);
      }
      if (nx === void 0) {
        nx = 10;
      }
      if (ny === void 0) {
        ny = 10;
      }
      if (nz === void 0) {
        nz = 10;
      }
      super();
      this.nx = nx;
      this.ny = ny;
      this.nz = nz;
      this.aabbMin = aabbMin;
      this.aabbMax = aabbMax;
      const nbins = this.nx * this.ny * this.nz;
      if (nbins <= 0) {
        throw "GridBroadphase: Each dimension's n must be >0";
      }
      this.bins = [];
      this.binLengths = [];
      this.bins.length = nbins;
      this.binLengths.length = nbins;
      for (let i = 0; i < nbins; i++) {
        this.bins[i] = [];
        this.binLengths[i] = 0;
      }
    }
    /**
     * Get all the collision pairs in the physics world
     */
    collisionPairs(world, pairs1, pairs2) {
      const N = world.bodies.length;
      const bodies = world.bodies;
      const max = this.aabbMax;
      const min = this.aabbMin;
      const nx = this.nx;
      const ny = this.ny;
      const nz = this.nz;
      const xstep = ny * nz;
      const ystep = nz;
      const zstep = 1;
      const xmax = max.x;
      const ymax = max.y;
      const zmax = max.z;
      const xmin = min.x;
      const ymin = min.y;
      const zmin = min.z;
      const xmult = nx / (xmax - xmin);
      const ymult = ny / (ymax - ymin);
      const zmult = nz / (zmax - zmin);
      const binsizeX = (xmax - xmin) / nx;
      const binsizeY = (ymax - ymin) / ny;
      const binsizeZ = (zmax - zmin) / nz;
      const binRadius = Math.sqrt(binsizeX * binsizeX + binsizeY * binsizeY + binsizeZ * binsizeZ) * 0.5;
      const types = Shape.types;
      const SPHERE = types.SPHERE;
      const PLANE = types.PLANE;
      types.BOX;
      types.COMPOUND;
      types.CONVEXPOLYHEDRON;
      const bins = this.bins;
      const binLengths = this.binLengths;
      const Nbins = this.bins.length;
      for (let i = 0; i !== Nbins; i++) {
        binLengths[i] = 0;
      }
      const ceil = Math.ceil;
      function addBoxToBins(x0, y0, z0, x1, y1, z1, bi) {
        let xoff0 = (x0 - xmin) * xmult | 0;
        let yoff0 = (y0 - ymin) * ymult | 0;
        let zoff0 = (z0 - zmin) * zmult | 0;
        let xoff1 = ceil((x1 - xmin) * xmult);
        let yoff1 = ceil((y1 - ymin) * ymult);
        let zoff1 = ceil((z1 - zmin) * zmult);
        if (xoff0 < 0) {
          xoff0 = 0;
        } else if (xoff0 >= nx) {
          xoff0 = nx - 1;
        }
        if (yoff0 < 0) {
          yoff0 = 0;
        } else if (yoff0 >= ny) {
          yoff0 = ny - 1;
        }
        if (zoff0 < 0) {
          zoff0 = 0;
        } else if (zoff0 >= nz) {
          zoff0 = nz - 1;
        }
        if (xoff1 < 0) {
          xoff1 = 0;
        } else if (xoff1 >= nx) {
          xoff1 = nx - 1;
        }
        if (yoff1 < 0) {
          yoff1 = 0;
        } else if (yoff1 >= ny) {
          yoff1 = ny - 1;
        }
        if (zoff1 < 0) {
          zoff1 = 0;
        } else if (zoff1 >= nz) {
          zoff1 = nz - 1;
        }
        xoff0 *= xstep;
        yoff0 *= ystep;
        zoff0 *= zstep;
        xoff1 *= xstep;
        yoff1 *= ystep;
        zoff1 *= zstep;
        for (let xoff = xoff0; xoff <= xoff1; xoff += xstep) {
          for (let yoff = yoff0; yoff <= yoff1; yoff += ystep) {
            for (let zoff = zoff0; zoff <= zoff1; zoff += zstep) {
              const idx = xoff + yoff + zoff;
              bins[idx][binLengths[idx]++] = bi;
            }
          }
        }
      }
      for (let i = 0; i !== N; i++) {
        const bi = bodies[i];
        const si = bi.shapes[0];
        switch (si.type) {
          case SPHERE: {
            const shape = si;
            const x = bi.position.x;
            const y = bi.position.y;
            const z = bi.position.z;
            const r = shape.radius;
            addBoxToBins(x - r, y - r, z - r, x + r, y + r, z + r, bi);
            break;
          }
          case PLANE: {
            const shape = si;
            if (shape.worldNormalNeedsUpdate) {
              shape.computeWorldNormal(bi.quaternion);
            }
            const planeNormal = shape.worldNormal;
            const xreset = xmin + binsizeX * 0.5 - bi.position.x;
            const yreset = ymin + binsizeY * 0.5 - bi.position.y;
            const zreset = zmin + binsizeZ * 0.5 - bi.position.z;
            const d = GridBroadphase_collisionPairs_d;
            d.set(xreset, yreset, zreset);
            for (let xi = 0, xoff = 0; xi !== nx; xi++, xoff += xstep, d.y = yreset, d.x += binsizeX) {
              for (let yi = 0, yoff = 0; yi !== ny; yi++, yoff += ystep, d.z = zreset, d.y += binsizeY) {
                for (let zi = 0, zoff = 0; zi !== nz; zi++, zoff += zstep, d.z += binsizeZ) {
                  if (d.dot(planeNormal) < binRadius) {
                    const idx = xoff + yoff + zoff;
                    bins[idx][binLengths[idx]++] = bi;
                  }
                }
              }
            }
            break;
          }
          default: {
            if (bi.aabbNeedsUpdate) {
              bi.updateAABB();
            }
            addBoxToBins(bi.aabb.lowerBound.x, bi.aabb.lowerBound.y, bi.aabb.lowerBound.z, bi.aabb.upperBound.x, bi.aabb.upperBound.y, bi.aabb.upperBound.z, bi);
            break;
          }
        }
      }
      for (let i = 0; i !== Nbins; i++) {
        const binLength = binLengths[i];
        if (binLength > 1) {
          const bin = bins[i];
          for (let xi = 0; xi !== binLength; xi++) {
            const bi = bin[xi];
            for (let yi = 0; yi !== xi; yi++) {
              const bj = bin[yi];
              if (this.needBroadphaseCollision(bi, bj)) {
                this.intersectionTest(bi, bj, pairs1, pairs2);
              }
            }
          }
        }
      }
      this.makePairsUnique(pairs1, pairs2);
    }
  };
  var GridBroadphase_collisionPairs_d = new Vec3();
  new Vec3();
  var NaiveBroadphase = class extends Broadphase {
    /**
     * @todo Remove useless constructor
     */
    constructor() {
      super();
    }
    /**
     * Get all the collision pairs in the physics world
     */
    collisionPairs(world, pairs1, pairs2) {
      const bodies = world.bodies;
      const n = bodies.length;
      let bi;
      let bj;
      for (let i = 0; i !== n; i++) {
        for (let j = 0; j !== i; j++) {
          bi = bodies[i];
          bj = bodies[j];
          if (!this.needBroadphaseCollision(bi, bj)) {
            continue;
          }
          this.intersectionTest(bi, bj, pairs1, pairs2);
        }
      }
    }
    /**
     * Returns all the bodies within an AABB.
     * @param result An array to store resulting bodies in.
     */
    aabbQuery(world, aabb, result) {
      if (result === void 0) {
        result = [];
      }
      for (let i = 0; i < world.bodies.length; i++) {
        const b2 = world.bodies[i];
        if (b2.aabbNeedsUpdate) {
          b2.updateAABB();
        }
        if (b2.aabb.overlaps(aabb)) {
          result.push(b2);
        }
      }
      return result;
    }
  };
  var RaycastResult = class {
    /**
     * rayFromWorld
     */
    /**
     * rayToWorld
     */
    /**
     * hitNormalWorld
     */
    /**
     * hitPointWorld
     */
    /**
     * hasHit
     */
    /**
     * shape
     */
    /**
     * body
     */
    /**
     * The index of the hit triangle, if the hit shape was a trimesh
     */
    /**
     * Distance to the hit. Will be set to -1 if there was no hit
     */
    /**
     * If the ray should stop traversing the bodies
     */
    constructor() {
      this.rayFromWorld = new Vec3();
      this.rayToWorld = new Vec3();
      this.hitNormalWorld = new Vec3();
      this.hitPointWorld = new Vec3();
      this.hasHit = false;
      this.shape = null;
      this.body = null;
      this.hitFaceIndex = -1;
      this.distance = -1;
      this.shouldStop = false;
    }
    /**
     * Reset all result data.
     */
    reset() {
      this.rayFromWorld.setZero();
      this.rayToWorld.setZero();
      this.hitNormalWorld.setZero();
      this.hitPointWorld.setZero();
      this.hasHit = false;
      this.shape = null;
      this.body = null;
      this.hitFaceIndex = -1;
      this.distance = -1;
      this.shouldStop = false;
    }
    /**
     * abort
     */
    abort() {
      this.shouldStop = true;
    }
    /**
     * Set result data.
     */
    set(rayFromWorld, rayToWorld, hitNormalWorld, hitPointWorld, shape, body, distance) {
      this.rayFromWorld.copy(rayFromWorld);
      this.rayToWorld.copy(rayToWorld);
      this.hitNormalWorld.copy(hitNormalWorld);
      this.hitPointWorld.copy(hitPointWorld);
      this.shape = shape;
      this.body = body;
      this.distance = distance;
    }
  };
  var _Shape$types$SPHERE;
  var _Shape$types$PLANE;
  var _Shape$types$BOX;
  var _Shape$types$CYLINDER;
  var _Shape$types$CONVEXPO;
  var _Shape$types$HEIGHTFI;
  var _Shape$types$TRIMESH;
  var RAY_MODES = {
    /** CLOSEST */
    CLOSEST: 1,
    /** ANY */
    ANY: 2,
    /** ALL */
    ALL: 4
  };
  _Shape$types$SPHERE = Shape.types.SPHERE;
  _Shape$types$PLANE = Shape.types.PLANE;
  _Shape$types$BOX = Shape.types.BOX;
  _Shape$types$CYLINDER = Shape.types.CYLINDER;
  _Shape$types$CONVEXPO = Shape.types.CONVEXPOLYHEDRON;
  _Shape$types$HEIGHTFI = Shape.types.HEIGHTFIELD;
  _Shape$types$TRIMESH = Shape.types.TRIMESH;
  var Ray = class _Ray {
    /**
     * from
     */
    /**
     * to
     */
    /**
     * direction
     */
    /**
     * The precision of the ray. Used when checking parallelity etc.
     * @default 0.0001
     */
    /**
     * Set to `false` if you don't want the Ray to take `collisionResponse` flags into account on bodies and shapes.
     * @default true
     */
    /**
     * If set to `true`, the ray skips any hits with normal.dot(rayDirection) < 0.
     * @default false
     */
    /**
     * collisionFilterMask
     * @default -1
     */
    /**
     * collisionFilterGroup
     * @default -1
     */
    /**
     * The intersection mode. Should be Ray.ANY, Ray.ALL or Ray.CLOSEST.
     * @default RAY.ANY
     */
    /**
     * Current result object.
     */
    /**
     * Will be set to `true` during intersectWorld() if the ray hit anything.
     */
    /**
     * User-provided result callback. Will be used if mode is Ray.ALL.
     */
    /**
     * CLOSEST
     */
    /**
     * ANY
     */
    /**
     * ALL
     */
    get [_Shape$types$SPHERE]() {
      return this._intersectSphere;
    }
    get [_Shape$types$PLANE]() {
      return this._intersectPlane;
    }
    get [_Shape$types$BOX]() {
      return this._intersectBox;
    }
    get [_Shape$types$CYLINDER]() {
      return this._intersectConvex;
    }
    get [_Shape$types$CONVEXPO]() {
      return this._intersectConvex;
    }
    get [_Shape$types$HEIGHTFI]() {
      return this._intersectHeightfield;
    }
    get [_Shape$types$TRIMESH]() {
      return this._intersectTrimesh;
    }
    constructor(from, to) {
      if (from === void 0) {
        from = new Vec3();
      }
      if (to === void 0) {
        to = new Vec3();
      }
      this.from = from.clone();
      this.to = to.clone();
      this.direction = new Vec3();
      this.precision = 1e-4;
      this.checkCollisionResponse = true;
      this.skipBackfaces = false;
      this.collisionFilterMask = -1;
      this.collisionFilterGroup = -1;
      this.mode = _Ray.ANY;
      this.result = new RaycastResult();
      this.hasHit = false;
      this.callback = (result) => {
      };
    }
    /**
     * Do itersection against all bodies in the given World.
     * @return True if the ray hit anything, otherwise false.
     */
    intersectWorld(world, options) {
      this.mode = options.mode || _Ray.ANY;
      this.result = options.result || new RaycastResult();
      this.skipBackfaces = !!options.skipBackfaces;
      this.collisionFilterMask = typeof options.collisionFilterMask !== "undefined" ? options.collisionFilterMask : -1;
      this.collisionFilterGroup = typeof options.collisionFilterGroup !== "undefined" ? options.collisionFilterGroup : -1;
      this.checkCollisionResponse = typeof options.checkCollisionResponse !== "undefined" ? options.checkCollisionResponse : true;
      if (options.from) {
        this.from.copy(options.from);
      }
      if (options.to) {
        this.to.copy(options.to);
      }
      this.callback = options.callback || (() => {
      });
      this.hasHit = false;
      this.result.reset();
      this.updateDirection();
      this.getAABB(tmpAABB$1);
      tmpArray.length = 0;
      world.broadphase.aabbQuery(world, tmpAABB$1, tmpArray);
      this.intersectBodies(tmpArray);
      return this.hasHit;
    }
    /**
     * Shoot a ray at a body, get back information about the hit.
     * @deprecated @param result set the result property of the Ray instead.
     */
    intersectBody(body, result) {
      if (result) {
        this.result = result;
        this.updateDirection();
      }
      const checkCollisionResponse = this.checkCollisionResponse;
      if (checkCollisionResponse && !body.collisionResponse) {
        return;
      }
      if ((this.collisionFilterGroup & body.collisionFilterMask) === 0 || (body.collisionFilterGroup & this.collisionFilterMask) === 0) {
        return;
      }
      const xi = intersectBody_xi;
      const qi = intersectBody_qi;
      for (let i = 0, N = body.shapes.length; i < N; i++) {
        const shape = body.shapes[i];
        if (checkCollisionResponse && !shape.collisionResponse) {
          continue;
        }
        body.quaternion.mult(body.shapeOrientations[i], qi);
        body.quaternion.vmult(body.shapeOffsets[i], xi);
        xi.vadd(body.position, xi);
        this.intersectShape(shape, qi, xi, body);
        if (this.result.shouldStop) {
          break;
        }
      }
    }
    /**
     * Shoot a ray at an array bodies, get back information about the hit.
     * @param bodies An array of Body objects.
     * @deprecated @param result set the result property of the Ray instead.
     *
     */
    intersectBodies(bodies, result) {
      if (result) {
        this.result = result;
        this.updateDirection();
      }
      for (let i = 0, l = bodies.length; !this.result.shouldStop && i < l; i++) {
        this.intersectBody(bodies[i]);
      }
    }
    /**
     * Updates the direction vector.
     */
    updateDirection() {
      this.to.vsub(this.from, this.direction);
      this.direction.normalize();
    }
    intersectShape(shape, quat, position, body) {
      const from = this.from;
      const distance = distanceFromIntersection(from, this.direction, position);
      if (distance > shape.boundingSphereRadius) {
        return;
      }
      const intersectMethod = this[shape.type];
      if (intersectMethod) {
        intersectMethod.call(this, shape, quat, position, body, shape);
      }
    }
    _intersectBox(box, quat, position, body, reportedShape) {
      return this._intersectConvex(box.convexPolyhedronRepresentation, quat, position, body, reportedShape);
    }
    _intersectPlane(shape, quat, position, body, reportedShape) {
      const from = this.from;
      const to = this.to;
      const direction = this.direction;
      const worldNormal = new Vec3(0, 0, 1);
      quat.vmult(worldNormal, worldNormal);
      const len = new Vec3();
      from.vsub(position, len);
      const planeToFrom = len.dot(worldNormal);
      to.vsub(position, len);
      const planeToTo = len.dot(worldNormal);
      if (planeToFrom * planeToTo > 0) {
        return;
      }
      if (from.distanceTo(to) < planeToFrom) {
        return;
      }
      const n_dot_dir = worldNormal.dot(direction);
      if (Math.abs(n_dot_dir) < this.precision) {
        return;
      }
      const planePointToFrom = new Vec3();
      const dir_scaled_with_t = new Vec3();
      const hitPointWorld = new Vec3();
      from.vsub(position, planePointToFrom);
      const t = -worldNormal.dot(planePointToFrom) / n_dot_dir;
      direction.scale(t, dir_scaled_with_t);
      from.vadd(dir_scaled_with_t, hitPointWorld);
      this.reportIntersection(worldNormal, hitPointWorld, reportedShape, body, -1);
    }
    /**
     * Get the world AABB of the ray.
     */
    getAABB(aabb) {
      const {
        lowerBound,
        upperBound
      } = aabb;
      const to = this.to;
      const from = this.from;
      lowerBound.x = Math.min(to.x, from.x);
      lowerBound.y = Math.min(to.y, from.y);
      lowerBound.z = Math.min(to.z, from.z);
      upperBound.x = Math.max(to.x, from.x);
      upperBound.y = Math.max(to.y, from.y);
      upperBound.z = Math.max(to.z, from.z);
    }
    _intersectHeightfield(shape, quat, position, body, reportedShape) {
      shape.data;
      shape.elementSize;
      const localRay = intersectHeightfield_localRay;
      localRay.from.copy(this.from);
      localRay.to.copy(this.to);
      Transform.pointToLocalFrame(position, quat, localRay.from, localRay.from);
      Transform.pointToLocalFrame(position, quat, localRay.to, localRay.to);
      localRay.updateDirection();
      const index = intersectHeightfield_index;
      let iMinX;
      let iMinY;
      let iMaxX;
      let iMaxY;
      iMinX = iMinY = 0;
      iMaxX = iMaxY = shape.data.length - 1;
      const aabb = new AABB();
      localRay.getAABB(aabb);
      shape.getIndexOfPosition(aabb.lowerBound.x, aabb.lowerBound.y, index, true);
      iMinX = Math.max(iMinX, index[0]);
      iMinY = Math.max(iMinY, index[1]);
      shape.getIndexOfPosition(aabb.upperBound.x, aabb.upperBound.y, index, true);
      iMaxX = Math.min(iMaxX, index[0] + 1);
      iMaxY = Math.min(iMaxY, index[1] + 1);
      for (let i = iMinX; i < iMaxX; i++) {
        for (let j = iMinY; j < iMaxY; j++) {
          if (this.result.shouldStop) {
            return;
          }
          shape.getAabbAtIndex(i, j, aabb);
          if (!aabb.overlapsRay(localRay)) {
            continue;
          }
          shape.getConvexTrianglePillar(i, j, false);
          Transform.pointToWorldFrame(position, quat, shape.pillarOffset, worldPillarOffset);
          this._intersectConvex(shape.pillarConvex, quat, worldPillarOffset, body, reportedShape, intersectConvexOptions);
          if (this.result.shouldStop) {
            return;
          }
          shape.getConvexTrianglePillar(i, j, true);
          Transform.pointToWorldFrame(position, quat, shape.pillarOffset, worldPillarOffset);
          this._intersectConvex(shape.pillarConvex, quat, worldPillarOffset, body, reportedShape, intersectConvexOptions);
        }
      }
    }
    _intersectSphere(sphere, quat, position, body, reportedShape) {
      const from = this.from;
      const to = this.to;
      const r = sphere.radius;
      const a2 = (to.x - from.x) ** 2 + (to.y - from.y) ** 2 + (to.z - from.z) ** 2;
      const b2 = 2 * ((to.x - from.x) * (from.x - position.x) + (to.y - from.y) * (from.y - position.y) + (to.z - from.z) * (from.z - position.z));
      const c2 = (from.x - position.x) ** 2 + (from.y - position.y) ** 2 + (from.z - position.z) ** 2 - r ** 2;
      const delta = b2 ** 2 - 4 * a2 * c2;
      const intersectionPoint = Ray_intersectSphere_intersectionPoint;
      const normal = Ray_intersectSphere_normal;
      if (delta < 0) {
        return;
      } else if (delta === 0) {
        from.lerp(to, delta, intersectionPoint);
        intersectionPoint.vsub(position, normal);
        normal.normalize();
        this.reportIntersection(normal, intersectionPoint, reportedShape, body, -1);
      } else {
        const d1 = (-b2 - Math.sqrt(delta)) / (2 * a2);
        const d2 = (-b2 + Math.sqrt(delta)) / (2 * a2);
        if (d1 >= 0 && d1 <= 1) {
          from.lerp(to, d1, intersectionPoint);
          intersectionPoint.vsub(position, normal);
          normal.normalize();
          this.reportIntersection(normal, intersectionPoint, reportedShape, body, -1);
        }
        if (this.result.shouldStop) {
          return;
        }
        if (d2 >= 0 && d2 <= 1) {
          from.lerp(to, d2, intersectionPoint);
          intersectionPoint.vsub(position, normal);
          normal.normalize();
          this.reportIntersection(normal, intersectionPoint, reportedShape, body, -1);
        }
      }
    }
    _intersectConvex(shape, quat, position, body, reportedShape, options) {
      intersectConvex_minDistNormal;
      const normal = intersectConvex_normal;
      const vector = intersectConvex_vector;
      intersectConvex_minDistIntersect;
      const faceList = options && options.faceList || null;
      const faces = shape.faces;
      const vertices = shape.vertices;
      const normals = shape.faceNormals;
      const direction = this.direction;
      const from = this.from;
      const to = this.to;
      const fromToDistance = from.distanceTo(to);
      const Nfaces = faceList ? faceList.length : faces.length;
      const result = this.result;
      for (let j = 0; !result.shouldStop && j < Nfaces; j++) {
        const fi = faceList ? faceList[j] : j;
        const face = faces[fi];
        const faceNormal = normals[fi];
        const q = quat;
        const x = position;
        vector.copy(vertices[face[0]]);
        q.vmult(vector, vector);
        vector.vadd(x, vector);
        vector.vsub(from, vector);
        q.vmult(faceNormal, normal);
        const dot = direction.dot(normal);
        if (Math.abs(dot) < this.precision) {
          continue;
        }
        const scalar = normal.dot(vector) / dot;
        if (scalar < 0) {
          continue;
        }
        direction.scale(scalar, intersectPoint);
        intersectPoint.vadd(from, intersectPoint);
        a.copy(vertices[face[0]]);
        q.vmult(a, a);
        x.vadd(a, a);
        for (let i = 1; !result.shouldStop && i < face.length - 1; i++) {
          b.copy(vertices[face[i]]);
          c.copy(vertices[face[i + 1]]);
          q.vmult(b, b);
          q.vmult(c, c);
          x.vadd(b, b);
          x.vadd(c, c);
          const distance = intersectPoint.distanceTo(from);
          if (!(_Ray.pointInTriangle(intersectPoint, a, b, c) || _Ray.pointInTriangle(intersectPoint, b, a, c)) || distance > fromToDistance) {
            continue;
          }
          this.reportIntersection(normal, intersectPoint, reportedShape, body, fi);
        }
      }
    }
    /**
     * @todo Optimize by transforming the world to local space first.
     * @todo Use Octree lookup
     */
    _intersectTrimesh(mesh, quat, position, body, reportedShape, options) {
      const normal = intersectTrimesh_normal;
      const triangles = intersectTrimesh_triangles;
      const treeTransform = intersectTrimesh_treeTransform;
      const vector = intersectConvex_vector;
      const localDirection = intersectTrimesh_localDirection;
      const localFrom = intersectTrimesh_localFrom;
      const localTo = intersectTrimesh_localTo;
      const worldIntersectPoint = intersectTrimesh_worldIntersectPoint;
      const worldNormal = intersectTrimesh_worldNormal;
      const indices = mesh.indices;
      mesh.vertices;
      const from = this.from;
      const to = this.to;
      const direction = this.direction;
      treeTransform.position.copy(position);
      treeTransform.quaternion.copy(quat);
      Transform.vectorToLocalFrame(position, quat, direction, localDirection);
      Transform.pointToLocalFrame(position, quat, from, localFrom);
      Transform.pointToLocalFrame(position, quat, to, localTo);
      localTo.x *= mesh.scale.x;
      localTo.y *= mesh.scale.y;
      localTo.z *= mesh.scale.z;
      localFrom.x *= mesh.scale.x;
      localFrom.y *= mesh.scale.y;
      localFrom.z *= mesh.scale.z;
      localTo.vsub(localFrom, localDirection);
      localDirection.normalize();
      const fromToDistanceSquared = localFrom.distanceSquared(localTo);
      mesh.tree.rayQuery(this, treeTransform, triangles);
      for (let i = 0, N = triangles.length; !this.result.shouldStop && i !== N; i++) {
        const trianglesIndex = triangles[i];
        mesh.getNormal(trianglesIndex, normal);
        mesh.getVertex(indices[trianglesIndex * 3], a);
        a.vsub(localFrom, vector);
        const dot = localDirection.dot(normal);
        const scalar = normal.dot(vector) / dot;
        if (scalar < 0) {
          continue;
        }
        localDirection.scale(scalar, intersectPoint);
        intersectPoint.vadd(localFrom, intersectPoint);
        mesh.getVertex(indices[trianglesIndex * 3 + 1], b);
        mesh.getVertex(indices[trianglesIndex * 3 + 2], c);
        const squaredDistance = intersectPoint.distanceSquared(localFrom);
        if (!(_Ray.pointInTriangle(intersectPoint, b, a, c) || _Ray.pointInTriangle(intersectPoint, a, b, c)) || squaredDistance > fromToDistanceSquared) {
          continue;
        }
        Transform.vectorToWorldFrame(quat, normal, worldNormal);
        Transform.pointToWorldFrame(position, quat, intersectPoint, worldIntersectPoint);
        this.reportIntersection(worldNormal, worldIntersectPoint, reportedShape, body, trianglesIndex);
      }
      triangles.length = 0;
    }
    /**
     * @return True if the intersections should continue
     */
    reportIntersection(normal, hitPointWorld, shape, body, hitFaceIndex) {
      const from = this.from;
      const to = this.to;
      const distance = from.distanceTo(hitPointWorld);
      const result = this.result;
      if (this.skipBackfaces && normal.dot(this.direction) > 0) {
        return;
      }
      result.hitFaceIndex = typeof hitFaceIndex !== "undefined" ? hitFaceIndex : -1;
      switch (this.mode) {
        case _Ray.ALL:
          this.hasHit = true;
          result.set(from, to, normal, hitPointWorld, shape, body, distance);
          result.hasHit = true;
          this.callback(result);
          break;
        case _Ray.CLOSEST:
          if (distance < result.distance || !result.hasHit) {
            this.hasHit = true;
            result.hasHit = true;
            result.set(from, to, normal, hitPointWorld, shape, body, distance);
          }
          break;
        case _Ray.ANY:
          this.hasHit = true;
          result.hasHit = true;
          result.set(from, to, normal, hitPointWorld, shape, body, distance);
          result.shouldStop = true;
          break;
      }
    }
    /**
     * As per "Barycentric Technique" as named
     * {@link https://www.blackpawn.com/texts/pointinpoly/default.html here} but without the division
     */
    static pointInTriangle(p, a2, b2, c2) {
      c2.vsub(a2, v0);
      b2.vsub(a2, v1);
      p.vsub(a2, v2);
      const dot00 = v0.dot(v0);
      const dot01 = v0.dot(v1);
      const dot02 = v0.dot(v2);
      const dot11 = v1.dot(v1);
      const dot12 = v1.dot(v2);
      let u;
      let v;
      return (u = dot11 * dot02 - dot01 * dot12) >= 0 && (v = dot00 * dot12 - dot01 * dot02) >= 0 && u + v < dot00 * dot11 - dot01 * dot01;
    }
  };
  Ray.CLOSEST = RAY_MODES.CLOSEST;
  Ray.ANY = RAY_MODES.ANY;
  Ray.ALL = RAY_MODES.ALL;
  var tmpAABB$1 = new AABB();
  var tmpArray = [];
  var v1 = new Vec3();
  var v2 = new Vec3();
  var intersectBody_xi = new Vec3();
  var intersectBody_qi = new Quaternion();
  var intersectPoint = new Vec3();
  var a = new Vec3();
  var b = new Vec3();
  var c = new Vec3();
  new Vec3();
  new RaycastResult();
  var intersectConvexOptions = {
    faceList: [0]
  };
  var worldPillarOffset = new Vec3();
  var intersectHeightfield_localRay = new Ray();
  var intersectHeightfield_index = [];
  var Ray_intersectSphere_intersectionPoint = new Vec3();
  var Ray_intersectSphere_normal = new Vec3();
  var intersectConvex_normal = new Vec3();
  var intersectConvex_minDistNormal = new Vec3();
  var intersectConvex_minDistIntersect = new Vec3();
  var intersectConvex_vector = new Vec3();
  var intersectTrimesh_normal = new Vec3();
  var intersectTrimesh_localDirection = new Vec3();
  var intersectTrimesh_localFrom = new Vec3();
  var intersectTrimesh_localTo = new Vec3();
  var intersectTrimesh_worldNormal = new Vec3();
  var intersectTrimesh_worldIntersectPoint = new Vec3();
  new AABB();
  var intersectTrimesh_triangles = [];
  var intersectTrimesh_treeTransform = new Transform();
  var v0 = new Vec3();
  var intersect = new Vec3();
  function distanceFromIntersection(from, direction, position) {
    position.vsub(from, v0);
    const dot = v0.dot(direction);
    direction.scale(dot, intersect);
    intersect.vadd(from, intersect);
    const distance = position.distanceTo(intersect);
    return distance;
  }
  var SAPBroadphase = class _SAPBroadphase extends Broadphase {
    /**
     * List of bodies currently in the broadphase.
     */
    /**
     * The world to search in.
     */
    /**
     * Axis to sort the bodies along.
     * Set to 0 for x axis, and 1 for y axis.
     * For best performance, pick the axis where bodies are most distributed.
     */
    /**
     * Check if the bounds of two bodies overlap, along the given SAP axis.
     */
    static checkBounds(bi, bj, axisIndex) {
      let biPos;
      let bjPos;
      if (axisIndex === 0) {
        biPos = bi.position.x;
        bjPos = bj.position.x;
      } else if (axisIndex === 1) {
        biPos = bi.position.y;
        bjPos = bj.position.y;
      } else if (axisIndex === 2) {
        biPos = bi.position.z;
        bjPos = bj.position.z;
      }
      const ri = bi.boundingRadius, rj = bj.boundingRadius, boundA2 = biPos + ri, boundB1 = bjPos - rj;
      return boundB1 < boundA2;
    }
    // Note: these are identical, save for x/y/z lowerbound
    /**
     * insertionSortX
     */
    static insertionSortX(a2) {
      for (let i = 1, l = a2.length; i < l; i++) {
        const v = a2[i];
        let j;
        for (j = i - 1; j >= 0; j--) {
          if (a2[j].aabb.lowerBound.x <= v.aabb.lowerBound.x) {
            break;
          }
          a2[j + 1] = a2[j];
        }
        a2[j + 1] = v;
      }
      return a2;
    }
    /**
     * insertionSortY
     */
    static insertionSortY(a2) {
      for (let i = 1, l = a2.length; i < l; i++) {
        const v = a2[i];
        let j;
        for (j = i - 1; j >= 0; j--) {
          if (a2[j].aabb.lowerBound.y <= v.aabb.lowerBound.y) {
            break;
          }
          a2[j + 1] = a2[j];
        }
        a2[j + 1] = v;
      }
      return a2;
    }
    /**
     * insertionSortZ
     */
    static insertionSortZ(a2) {
      for (let i = 1, l = a2.length; i < l; i++) {
        const v = a2[i];
        let j;
        for (j = i - 1; j >= 0; j--) {
          if (a2[j].aabb.lowerBound.z <= v.aabb.lowerBound.z) {
            break;
          }
          a2[j + 1] = a2[j];
        }
        a2[j + 1] = v;
      }
      return a2;
    }
    constructor(world) {
      super();
      this.axisList = [];
      this.world = null;
      this.axisIndex = 0;
      const axisList = this.axisList;
      this._addBodyHandler = (event) => {
        axisList.push(event.body);
      };
      this._removeBodyHandler = (event) => {
        const idx = axisList.indexOf(event.body);
        if (idx !== -1) {
          axisList.splice(idx, 1);
        }
      };
      if (world) {
        this.setWorld(world);
      }
    }
    /**
     * Change the world
     */
    setWorld(world) {
      this.axisList.length = 0;
      for (let i = 0; i < world.bodies.length; i++) {
        this.axisList.push(world.bodies[i]);
      }
      world.removeEventListener("addBody", this._addBodyHandler);
      world.removeEventListener("removeBody", this._removeBodyHandler);
      world.addEventListener("addBody", this._addBodyHandler);
      world.addEventListener("removeBody", this._removeBodyHandler);
      this.world = world;
      this.dirty = true;
    }
    /**
     * Collect all collision pairs
     */
    collisionPairs(world, p1, p2) {
      const bodies = this.axisList;
      const N = bodies.length;
      const axisIndex = this.axisIndex;
      let i;
      let j;
      if (this.dirty) {
        this.sortList();
        this.dirty = false;
      }
      for (i = 0; i !== N; i++) {
        const bi = bodies[i];
        for (j = i + 1; j < N; j++) {
          const bj = bodies[j];
          if (!this.needBroadphaseCollision(bi, bj)) {
            continue;
          }
          if (!_SAPBroadphase.checkBounds(bi, bj, axisIndex)) {
            break;
          }
          this.intersectionTest(bi, bj, p1, p2);
        }
      }
    }
    sortList() {
      const axisList = this.axisList;
      const axisIndex = this.axisIndex;
      const N = axisList.length;
      for (let i = 0; i !== N; i++) {
        const bi = axisList[i];
        if (bi.aabbNeedsUpdate) {
          bi.updateAABB();
        }
      }
      if (axisIndex === 0) {
        _SAPBroadphase.insertionSortX(axisList);
      } else if (axisIndex === 1) {
        _SAPBroadphase.insertionSortY(axisList);
      } else if (axisIndex === 2) {
        _SAPBroadphase.insertionSortZ(axisList);
      }
    }
    /**
     * Computes the variance of the body positions and estimates the best axis to use.
     * Will automatically set property `axisIndex`.
     */
    autoDetectAxis() {
      let sumX = 0;
      let sumX2 = 0;
      let sumY = 0;
      let sumY2 = 0;
      let sumZ = 0;
      let sumZ2 = 0;
      const bodies = this.axisList;
      const N = bodies.length;
      const invN = 1 / N;
      for (let i = 0; i !== N; i++) {
        const b2 = bodies[i];
        const centerX = b2.position.x;
        sumX += centerX;
        sumX2 += centerX * centerX;
        const centerY = b2.position.y;
        sumY += centerY;
        sumY2 += centerY * centerY;
        const centerZ = b2.position.z;
        sumZ += centerZ;
        sumZ2 += centerZ * centerZ;
      }
      const varianceX = sumX2 - sumX * sumX * invN;
      const varianceY = sumY2 - sumY * sumY * invN;
      const varianceZ = sumZ2 - sumZ * sumZ * invN;
      if (varianceX > varianceY) {
        if (varianceX > varianceZ) {
          this.axisIndex = 0;
        } else {
          this.axisIndex = 2;
        }
      } else if (varianceY > varianceZ) {
        this.axisIndex = 1;
      } else {
        this.axisIndex = 2;
      }
    }
    /**
     * Returns all the bodies within an AABB.
     * @param result An array to store resulting bodies in.
     */
    aabbQuery(world, aabb, result) {
      if (result === void 0) {
        result = [];
      }
      if (this.dirty) {
        this.sortList();
        this.dirty = false;
      }
      const axisIndex = this.axisIndex;
      let axis = "x";
      if (axisIndex === 1) {
        axis = "y";
      }
      if (axisIndex === 2) {
        axis = "z";
      }
      const axisList = this.axisList;
      aabb.lowerBound[axis];
      aabb.upperBound[axis];
      for (let i = 0; i < axisList.length; i++) {
        const b2 = axisList[i];
        if (b2.aabbNeedsUpdate) {
          b2.updateAABB();
        }
        if (b2.aabb.overlaps(aabb)) {
          result.push(b2);
        }
      }
      return result;
    }
  };
  var Utils = class {
    /**
     * Extend an options object with default values.
     * @param options The options object. May be falsy: in this case, a new object is created and returned.
     * @param defaults An object containing default values.
     * @return The modified options object.
     */
    static defaults(options, defaults) {
      if (options === void 0) {
        options = {};
      }
      for (let key in defaults) {
        if (!(key in options)) {
          options[key] = defaults[key];
        }
      }
      return options;
    }
  };
  var Constraint = class _Constraint {
    /**
     * Equations to be solved in this constraint.
     */
    /**
     * Body A.
     */
    /**
     * Body B.
     */
    /**
     * Set to false if you don't want the bodies to collide when they are connected.
     */
    constructor(bodyA, bodyB, options) {
      if (options === void 0) {
        options = {};
      }
      options = Utils.defaults(options, {
        collideConnected: true,
        wakeUpBodies: true
      });
      this.equations = [];
      this.bodyA = bodyA;
      this.bodyB = bodyB;
      this.id = _Constraint.idCounter++;
      this.collideConnected = options.collideConnected;
      if (options.wakeUpBodies) {
        if (bodyA) {
          bodyA.wakeUp();
        }
        if (bodyB) {
          bodyB.wakeUp();
        }
      }
    }
    /**
     * Update all the equations with data.
     */
    update() {
      throw new Error("method update() not implmemented in this Constraint subclass!");
    }
    /**
     * Enables all equations in the constraint.
     */
    enable() {
      const eqs = this.equations;
      for (let i = 0; i < eqs.length; i++) {
        eqs[i].enabled = true;
      }
    }
    /**
     * Disables all equations in the constraint.
     */
    disable() {
      const eqs = this.equations;
      for (let i = 0; i < eqs.length; i++) {
        eqs[i].enabled = false;
      }
    }
  };
  Constraint.idCounter = 0;
  var JacobianElement = class {
    /**
     * spatial
     */
    /**
     * rotational
     */
    constructor() {
      this.spatial = new Vec3();
      this.rotational = new Vec3();
    }
    /**
     * Multiply with other JacobianElement
     */
    multiplyElement(element) {
      return element.spatial.dot(this.spatial) + element.rotational.dot(this.rotational);
    }
    /**
     * Multiply with two vectors
     */
    multiplyVectors(spatial, rotational) {
      return spatial.dot(this.spatial) + rotational.dot(this.rotational);
    }
  };
  var Equation = class _Equation {
    /**
     * Minimum (read: negative max) force to be applied by the constraint.
     */
    /**
     * Maximum (read: positive max) force to be applied by the constraint.
     */
    /**
     * SPOOK parameter
     */
    /**
     * SPOOK parameter
     */
    /**
     * SPOOK parameter
     */
    /**
     * A number, proportional to the force added to the bodies.
     */
    constructor(bi, bj, minForce, maxForce) {
      if (minForce === void 0) {
        minForce = -1e6;
      }
      if (maxForce === void 0) {
        maxForce = 1e6;
      }
      this.id = _Equation.idCounter++;
      this.minForce = minForce;
      this.maxForce = maxForce;
      this.bi = bi;
      this.bj = bj;
      this.a = 0;
      this.b = 0;
      this.eps = 0;
      this.jacobianElementA = new JacobianElement();
      this.jacobianElementB = new JacobianElement();
      this.enabled = true;
      this.multiplier = 0;
      this.setSpookParams(1e7, 4, 1 / 60);
    }
    /**
     * Recalculates a, b, and eps.
     *
     * The Equation constructor sets typical SPOOK parameters as such:
     * * `stiffness` = 1e7
     * * `relaxation` = 4
     * * `timeStep`= 1 / 60, _note the hardcoded refresh rate._
     */
    setSpookParams(stiffness, relaxation, timeStep) {
      const d = relaxation;
      const k = stiffness;
      const h = timeStep;
      this.a = 4 / (h * (1 + 4 * d));
      this.b = 4 * d / (1 + 4 * d);
      this.eps = 4 / (h * h * k * (1 + 4 * d));
    }
    /**
     * Computes the right hand side of the SPOOK equation
     */
    computeB(a2, b2, h) {
      const GW = this.computeGW();
      const Gq = this.computeGq();
      const GiMf = this.computeGiMf();
      return -Gq * a2 - GW * b2 - GiMf * h;
    }
    /**
     * Computes G*q, where q are the generalized body coordinates
     */
    computeGq() {
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      const bi = this.bi;
      const bj = this.bj;
      const xi = bi.position;
      const xj = bj.position;
      return GA.spatial.dot(xi) + GB.spatial.dot(xj);
    }
    /**
     * Computes G*W, where W are the body velocities
     */
    computeGW() {
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      const bi = this.bi;
      const bj = this.bj;
      const vi = bi.velocity;
      const vj = bj.velocity;
      const wi = bi.angularVelocity;
      const wj = bj.angularVelocity;
      return GA.multiplyVectors(vi, wi) + GB.multiplyVectors(vj, wj);
    }
    /**
     * Computes G*Wlambda, where W are the body velocities
     */
    computeGWlambda() {
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      const bi = this.bi;
      const bj = this.bj;
      const vi = bi.vlambda;
      const vj = bj.vlambda;
      const wi = bi.wlambda;
      const wj = bj.wlambda;
      return GA.multiplyVectors(vi, wi) + GB.multiplyVectors(vj, wj);
    }
    /**
     * Computes G*inv(M)*f, where M is the mass matrix with diagonal blocks for each body, and f are the forces on the bodies.
     */
    computeGiMf() {
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      const bi = this.bi;
      const bj = this.bj;
      const fi = bi.force;
      const ti = bi.torque;
      const fj = bj.force;
      const tj = bj.torque;
      const invMassi = bi.invMassSolve;
      const invMassj = bj.invMassSolve;
      fi.scale(invMassi, iMfi);
      fj.scale(invMassj, iMfj);
      bi.invInertiaWorldSolve.vmult(ti, invIi_vmult_taui);
      bj.invInertiaWorldSolve.vmult(tj, invIj_vmult_tauj);
      return GA.multiplyVectors(iMfi, invIi_vmult_taui) + GB.multiplyVectors(iMfj, invIj_vmult_tauj);
    }
    /**
     * Computes G*inv(M)*G'
     */
    computeGiMGt() {
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      const bi = this.bi;
      const bj = this.bj;
      const invMassi = bi.invMassSolve;
      const invMassj = bj.invMassSolve;
      const invIi = bi.invInertiaWorldSolve;
      const invIj = bj.invInertiaWorldSolve;
      let result = invMassi + invMassj;
      invIi.vmult(GA.rotational, tmp);
      result += tmp.dot(GA.rotational);
      invIj.vmult(GB.rotational, tmp);
      result += tmp.dot(GB.rotational);
      return result;
    }
    /**
     * Add constraint velocity to the bodies.
     */
    addToWlambda(deltalambda) {
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      const bi = this.bi;
      const bj = this.bj;
      const temp = addToWlambda_temp;
      bi.vlambda.addScaledVector(bi.invMassSolve * deltalambda, GA.spatial, bi.vlambda);
      bj.vlambda.addScaledVector(bj.invMassSolve * deltalambda, GB.spatial, bj.vlambda);
      bi.invInertiaWorldSolve.vmult(GA.rotational, temp);
      bi.wlambda.addScaledVector(deltalambda, temp, bi.wlambda);
      bj.invInertiaWorldSolve.vmult(GB.rotational, temp);
      bj.wlambda.addScaledVector(deltalambda, temp, bj.wlambda);
    }
    /**
     * Compute the denominator part of the SPOOK equation: C = G*inv(M)*G' + eps
     */
    computeC() {
      return this.computeGiMGt() + this.eps;
    }
  };
  Equation.idCounter = 0;
  var iMfi = new Vec3();
  var iMfj = new Vec3();
  var invIi_vmult_taui = new Vec3();
  var invIj_vmult_tauj = new Vec3();
  var tmp = new Vec3();
  var addToWlambda_temp = new Vec3();
  var ContactEquation = class extends Equation {
    /**
     * "bounciness": u1 = -e*u0
     */
    /**
     * World-oriented vector that goes from the center of bi to the contact point.
     */
    /**
     * World-oriented vector that starts in body j position and goes to the contact point.
     */
    /**
     * Contact normal, pointing out of body i.
     */
    constructor(bodyA, bodyB, maxForce) {
      if (maxForce === void 0) {
        maxForce = 1e6;
      }
      super(bodyA, bodyB, 0, maxForce);
      this.restitution = 0;
      this.ri = new Vec3();
      this.rj = new Vec3();
      this.ni = new Vec3();
    }
    computeB(h) {
      const a2 = this.a;
      const b2 = this.b;
      const bi = this.bi;
      const bj = this.bj;
      const ri = this.ri;
      const rj = this.rj;
      const rixn = ContactEquation_computeB_temp1;
      const rjxn = ContactEquation_computeB_temp2;
      const vi = bi.velocity;
      const wi = bi.angularVelocity;
      bi.force;
      bi.torque;
      const vj = bj.velocity;
      const wj = bj.angularVelocity;
      bj.force;
      bj.torque;
      const penetrationVec = ContactEquation_computeB_temp3;
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      const n = this.ni;
      ri.cross(n, rixn);
      rj.cross(n, rjxn);
      n.negate(GA.spatial);
      rixn.negate(GA.rotational);
      GB.spatial.copy(n);
      GB.rotational.copy(rjxn);
      penetrationVec.copy(bj.position);
      penetrationVec.vadd(rj, penetrationVec);
      penetrationVec.vsub(bi.position, penetrationVec);
      penetrationVec.vsub(ri, penetrationVec);
      const g = n.dot(penetrationVec);
      const ePlusOne = this.restitution + 1;
      const GW = ePlusOne * vj.dot(n) - ePlusOne * vi.dot(n) + wj.dot(rjxn) - wi.dot(rixn);
      const GiMf = this.computeGiMf();
      const B = -g * a2 - GW * b2 - h * GiMf;
      return B;
    }
    /**
     * Get the current relative velocity in the contact point.
     */
    getImpactVelocityAlongNormal() {
      const vi = ContactEquation_getImpactVelocityAlongNormal_vi;
      const vj = ContactEquation_getImpactVelocityAlongNormal_vj;
      const xi = ContactEquation_getImpactVelocityAlongNormal_xi;
      const xj = ContactEquation_getImpactVelocityAlongNormal_xj;
      const relVel = ContactEquation_getImpactVelocityAlongNormal_relVel;
      this.bi.position.vadd(this.ri, xi);
      this.bj.position.vadd(this.rj, xj);
      this.bi.getVelocityAtWorldPoint(xi, vi);
      this.bj.getVelocityAtWorldPoint(xj, vj);
      vi.vsub(vj, relVel);
      return this.ni.dot(relVel);
    }
  };
  var ContactEquation_computeB_temp1 = new Vec3();
  var ContactEquation_computeB_temp2 = new Vec3();
  var ContactEquation_computeB_temp3 = new Vec3();
  var ContactEquation_getImpactVelocityAlongNormal_vi = new Vec3();
  var ContactEquation_getImpactVelocityAlongNormal_vj = new Vec3();
  var ContactEquation_getImpactVelocityAlongNormal_xi = new Vec3();
  var ContactEquation_getImpactVelocityAlongNormal_xj = new Vec3();
  var ContactEquation_getImpactVelocityAlongNormal_relVel = new Vec3();
  var PointToPointConstraint = class extends Constraint {
    /**
     * Pivot, defined locally in bodyA.
     */
    /**
     * Pivot, defined locally in bodyB.
     */
    /**
     * @param pivotA The point relative to the center of mass of bodyA which bodyA is constrained to.
     * @param bodyB Body that will be constrained in a similar way to the same point as bodyA. We will therefore get a link between bodyA and bodyB. If not specified, bodyA will be constrained to a static point.
     * @param pivotB The point relative to the center of mass of bodyB which bodyB is constrained to.
     * @param maxForce The maximum force that should be applied to constrain the bodies.
     */
    constructor(bodyA, pivotA, bodyB, pivotB, maxForce) {
      if (pivotA === void 0) {
        pivotA = new Vec3();
      }
      if (pivotB === void 0) {
        pivotB = new Vec3();
      }
      if (maxForce === void 0) {
        maxForce = 1e6;
      }
      super(bodyA, bodyB);
      this.pivotA = pivotA.clone();
      this.pivotB = pivotB.clone();
      const x = this.equationX = new ContactEquation(bodyA, bodyB);
      const y = this.equationY = new ContactEquation(bodyA, bodyB);
      const z = this.equationZ = new ContactEquation(bodyA, bodyB);
      this.equations.push(x, y, z);
      x.minForce = y.minForce = z.minForce = -maxForce;
      x.maxForce = y.maxForce = z.maxForce = maxForce;
      x.ni.set(1, 0, 0);
      y.ni.set(0, 1, 0);
      z.ni.set(0, 0, 1);
    }
    update() {
      const bodyA = this.bodyA;
      const bodyB = this.bodyB;
      const x = this.equationX;
      const y = this.equationY;
      const z = this.equationZ;
      bodyA.quaternion.vmult(this.pivotA, x.ri);
      bodyB.quaternion.vmult(this.pivotB, x.rj);
      y.ri.copy(x.ri);
      y.rj.copy(x.rj);
      z.ri.copy(x.ri);
      z.rj.copy(x.rj);
    }
  };
  var ConeEquation = class extends Equation {
    /**
     * Local axis in A
     */
    /**
     * Local axis in B
     */
    /**
     * The "cone angle" to keep
     */
    constructor(bodyA, bodyB, options) {
      if (options === void 0) {
        options = {};
      }
      const maxForce = typeof options.maxForce !== "undefined" ? options.maxForce : 1e6;
      super(bodyA, bodyB, -maxForce, maxForce);
      this.axisA = options.axisA ? options.axisA.clone() : new Vec3(1, 0, 0);
      this.axisB = options.axisB ? options.axisB.clone() : new Vec3(0, 1, 0);
      this.angle = typeof options.angle !== "undefined" ? options.angle : 0;
    }
    computeB(h) {
      const a2 = this.a;
      const b2 = this.b;
      const ni = this.axisA;
      const nj = this.axisB;
      const nixnj = tmpVec1$2;
      const njxni = tmpVec2$2;
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      ni.cross(nj, nixnj);
      nj.cross(ni, njxni);
      GA.rotational.copy(njxni);
      GB.rotational.copy(nixnj);
      const g = Math.cos(this.angle) - ni.dot(nj);
      const GW = this.computeGW();
      const GiMf = this.computeGiMf();
      const B = -g * a2 - GW * b2 - h * GiMf;
      return B;
    }
  };
  var tmpVec1$2 = new Vec3();
  var tmpVec2$2 = new Vec3();
  var RotationalEquation = class extends Equation {
    /**
     * World oriented rotational axis.
     */
    /**
     * World oriented rotational axis.
     */
    /**
     * maxAngle
     */
    constructor(bodyA, bodyB, options) {
      if (options === void 0) {
        options = {};
      }
      const maxForce = typeof options.maxForce !== "undefined" ? options.maxForce : 1e6;
      super(bodyA, bodyB, -maxForce, maxForce);
      this.axisA = options.axisA ? options.axisA.clone() : new Vec3(1, 0, 0);
      this.axisB = options.axisB ? options.axisB.clone() : new Vec3(0, 1, 0);
      this.maxAngle = Math.PI / 2;
    }
    computeB(h) {
      const a2 = this.a;
      const b2 = this.b;
      const ni = this.axisA;
      const nj = this.axisB;
      const nixnj = tmpVec1$1;
      const njxni = tmpVec2$1;
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      ni.cross(nj, nixnj);
      nj.cross(ni, njxni);
      GA.rotational.copy(njxni);
      GB.rotational.copy(nixnj);
      const g = Math.cos(this.maxAngle) - ni.dot(nj);
      const GW = this.computeGW();
      const GiMf = this.computeGiMf();
      const B = -g * a2 - GW * b2 - h * GiMf;
      return B;
    }
  };
  var tmpVec1$1 = new Vec3();
  var tmpVec2$1 = new Vec3();
  var ConeTwistConstraint = class extends PointToPointConstraint {
    /**
     * The axis direction for the constraint of the body A.
     */
    /**
     * The axis direction for the constraint of the body B.
     */
    /**
     * The aperture angle of the cone.
     */
    /**
     * The twist angle of the joint.
     */
    constructor(bodyA, bodyB, options) {
      if (options === void 0) {
        options = {};
      }
      const maxForce = typeof options.maxForce !== "undefined" ? options.maxForce : 1e6;
      const pivotA = options.pivotA ? options.pivotA.clone() : new Vec3();
      const pivotB = options.pivotB ? options.pivotB.clone() : new Vec3();
      super(bodyA, pivotA, bodyB, pivotB, maxForce);
      this.axisA = options.axisA ? options.axisA.clone() : new Vec3();
      this.axisB = options.axisB ? options.axisB.clone() : new Vec3();
      this.collideConnected = !!options.collideConnected;
      this.angle = typeof options.angle !== "undefined" ? options.angle : 0;
      const c2 = this.coneEquation = new ConeEquation(bodyA, bodyB, options);
      const t = this.twistEquation = new RotationalEquation(bodyA, bodyB, options);
      this.twistAngle = typeof options.twistAngle !== "undefined" ? options.twistAngle : 0;
      c2.maxForce = 0;
      c2.minForce = -maxForce;
      t.maxForce = 0;
      t.minForce = -maxForce;
      this.equations.push(c2, t);
    }
    update() {
      const bodyA = this.bodyA;
      const bodyB = this.bodyB;
      const cone = this.coneEquation;
      const twist = this.twistEquation;
      super.update();
      bodyA.vectorToWorldFrame(this.axisA, cone.axisA);
      bodyB.vectorToWorldFrame(this.axisB, cone.axisB);
      this.axisA.tangents(twist.axisA, twist.axisA);
      bodyA.vectorToWorldFrame(twist.axisA, twist.axisA);
      this.axisB.tangents(twist.axisB, twist.axisB);
      bodyB.vectorToWorldFrame(twist.axisB, twist.axisB);
      cone.angle = this.angle;
      twist.maxAngle = this.twistAngle;
    }
  };
  new Vec3();
  new Vec3();
  var DistanceConstraint = class extends Constraint {
    /**
     * The distance to keep. If undefined, it will be set to the current distance between bodyA and bodyB
     */
    /**
     * @param distance The distance to keep. If undefined, it will be set to the current distance between bodyA and bodyB.
     * @param maxForce The maximum force that should be applied to constrain the bodies.
     */
    constructor(bodyA, bodyB, distance, maxForce) {
      if (maxForce === void 0) {
        maxForce = 1e6;
      }
      super(bodyA, bodyB);
      if (typeof distance === "undefined") {
        distance = bodyA.position.distanceTo(bodyB.position);
      }
      this.distance = distance;
      const eq = this.distanceEquation = new ContactEquation(bodyA, bodyB);
      this.equations.push(eq);
      eq.minForce = -maxForce;
      eq.maxForce = maxForce;
    }
    /**
     * update
     */
    update() {
      const bodyA = this.bodyA;
      const bodyB = this.bodyB;
      const eq = this.distanceEquation;
      const halfDist = this.distance * 0.5;
      const normal = eq.ni;
      bodyB.position.vsub(bodyA.position, normal);
      normal.normalize();
      normal.scale(halfDist, eq.ri);
      normal.scale(-halfDist, eq.rj);
    }
  };
  var LockConstraint = class extends PointToPointConstraint {
    constructor(bodyA, bodyB, options) {
      if (options === void 0) {
        options = {};
      }
      const maxForce = typeof options.maxForce !== "undefined" ? options.maxForce : 1e6;
      const pivotA = new Vec3();
      const pivotB = new Vec3();
      const halfWay = new Vec3();
      bodyA.position.vadd(bodyB.position, halfWay);
      halfWay.scale(0.5, halfWay);
      bodyB.pointToLocalFrame(halfWay, pivotB);
      bodyA.pointToLocalFrame(halfWay, pivotA);
      super(bodyA, pivotA, bodyB, pivotB, maxForce);
      this.xA = bodyA.vectorToLocalFrame(Vec3.UNIT_X);
      this.xB = bodyB.vectorToLocalFrame(Vec3.UNIT_X);
      this.yA = bodyA.vectorToLocalFrame(Vec3.UNIT_Y);
      this.yB = bodyB.vectorToLocalFrame(Vec3.UNIT_Y);
      this.zA = bodyA.vectorToLocalFrame(Vec3.UNIT_Z);
      this.zB = bodyB.vectorToLocalFrame(Vec3.UNIT_Z);
      const r1 = this.rotationalEquation1 = new RotationalEquation(bodyA, bodyB, options);
      const r2 = this.rotationalEquation2 = new RotationalEquation(bodyA, bodyB, options);
      const r3 = this.rotationalEquation3 = new RotationalEquation(bodyA, bodyB, options);
      this.equations.push(r1, r2, r3);
    }
    /**
     * update
     */
    update() {
      const bodyA = this.bodyA;
      const bodyB = this.bodyB;
      this.motorEquation;
      const r1 = this.rotationalEquation1;
      const r2 = this.rotationalEquation2;
      const r3 = this.rotationalEquation3;
      LockConstraint_update_tmpVec1;
      LockConstraint_update_tmpVec2;
      super.update();
      bodyA.vectorToWorldFrame(this.xA, r1.axisA);
      bodyB.vectorToWorldFrame(this.yB, r1.axisB);
      bodyA.vectorToWorldFrame(this.yA, r2.axisA);
      bodyB.vectorToWorldFrame(this.zB, r2.axisB);
      bodyA.vectorToWorldFrame(this.zA, r3.axisA);
      bodyB.vectorToWorldFrame(this.xB, r3.axisB);
    }
  };
  var LockConstraint_update_tmpVec1 = new Vec3();
  var LockConstraint_update_tmpVec2 = new Vec3();
  var RotationalMotorEquation = class extends Equation {
    /**
     * World oriented rotational axis.
     */
    /**
     * World oriented rotational axis.
     */
    /**
     * Motor velocity.
     */
    constructor(bodyA, bodyB, maxForce) {
      if (maxForce === void 0) {
        maxForce = 1e6;
      }
      super(bodyA, bodyB, -maxForce, maxForce);
      this.axisA = new Vec3();
      this.axisB = new Vec3();
      this.targetVelocity = 0;
    }
    computeB(h) {
      this.a;
      const b2 = this.b;
      this.bi;
      this.bj;
      const axisA = this.axisA;
      const axisB = this.axisB;
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      GA.rotational.copy(axisA);
      axisB.negate(GB.rotational);
      const GW = this.computeGW() - this.targetVelocity;
      const GiMf = this.computeGiMf();
      const B = -GW * b2 - h * GiMf;
      return B;
    }
  };
  var HingeConstraint = class extends PointToPointConstraint {
    /**
     * Rotation axis, defined locally in bodyA.
     */
    /**
     * Rotation axis, defined locally in bodyB.
     */
    constructor(bodyA, bodyB, options) {
      if (options === void 0) {
        options = {};
      }
      const maxForce = typeof options.maxForce !== "undefined" ? options.maxForce : 1e6;
      const pivotA = options.pivotA ? options.pivotA.clone() : new Vec3();
      const pivotB = options.pivotB ? options.pivotB.clone() : new Vec3();
      super(bodyA, pivotA, bodyB, pivotB, maxForce);
      const axisA = this.axisA = options.axisA ? options.axisA.clone() : new Vec3(1, 0, 0);
      axisA.normalize();
      const axisB = this.axisB = options.axisB ? options.axisB.clone() : new Vec3(1, 0, 0);
      axisB.normalize();
      this.collideConnected = !!options.collideConnected;
      const rotational1 = this.rotationalEquation1 = new RotationalEquation(bodyA, bodyB, options);
      const rotational2 = this.rotationalEquation2 = new RotationalEquation(bodyA, bodyB, options);
      const motor = this.motorEquation = new RotationalMotorEquation(bodyA, bodyB, maxForce);
      motor.enabled = false;
      this.equations.push(rotational1, rotational2, motor);
    }
    /**
     * enableMotor
     */
    enableMotor() {
      this.motorEquation.enabled = true;
    }
    /**
     * disableMotor
     */
    disableMotor() {
      this.motorEquation.enabled = false;
    }
    /**
     * setMotorSpeed
     */
    setMotorSpeed(speed) {
      this.motorEquation.targetVelocity = speed;
    }
    /**
     * setMotorMaxForce
     */
    setMotorMaxForce(maxForce) {
      this.motorEquation.maxForce = maxForce;
      this.motorEquation.minForce = -maxForce;
    }
    /**
     * update
     */
    update() {
      const bodyA = this.bodyA;
      const bodyB = this.bodyB;
      const motor = this.motorEquation;
      const r1 = this.rotationalEquation1;
      const r2 = this.rotationalEquation2;
      const worldAxisA = HingeConstraint_update_tmpVec1;
      const worldAxisB = HingeConstraint_update_tmpVec2;
      const axisA = this.axisA;
      const axisB = this.axisB;
      super.update();
      bodyA.quaternion.vmult(axisA, worldAxisA);
      bodyB.quaternion.vmult(axisB, worldAxisB);
      worldAxisA.tangents(r1.axisA, r2.axisA);
      r1.axisB.copy(worldAxisB);
      r2.axisB.copy(worldAxisB);
      if (this.motorEquation.enabled) {
        bodyA.quaternion.vmult(this.axisA, motor.axisA);
        bodyB.quaternion.vmult(this.axisB, motor.axisB);
      }
    }
  };
  var HingeConstraint_update_tmpVec1 = new Vec3();
  var HingeConstraint_update_tmpVec2 = new Vec3();
  var FrictionEquation = class extends Equation {
    // Tangent
    /**
     * @param slipForce should be +-F_friction = +-mu * F_normal = +-mu * m * g
     */
    constructor(bodyA, bodyB, slipForce) {
      super(bodyA, bodyB, -slipForce, slipForce);
      this.ri = new Vec3();
      this.rj = new Vec3();
      this.t = new Vec3();
    }
    computeB(h) {
      this.a;
      const b2 = this.b;
      this.bi;
      this.bj;
      const ri = this.ri;
      const rj = this.rj;
      const rixt = FrictionEquation_computeB_temp1;
      const rjxt = FrictionEquation_computeB_temp2;
      const t = this.t;
      ri.cross(t, rixt);
      rj.cross(t, rjxt);
      const GA = this.jacobianElementA;
      const GB = this.jacobianElementB;
      t.negate(GA.spatial);
      rixt.negate(GA.rotational);
      GB.spatial.copy(t);
      GB.rotational.copy(rjxt);
      const GW = this.computeGW();
      const GiMf = this.computeGiMf();
      const B = -GW * b2 - h * GiMf;
      return B;
    }
  };
  var FrictionEquation_computeB_temp1 = new Vec3();
  var FrictionEquation_computeB_temp2 = new Vec3();
  var ContactMaterial = class _ContactMaterial {
    /**
     * Identifier of this material.
     */
    /**
     * Participating materials.
     */
    /**
     * Friction coefficient.
     * @default 0.3
     */
    /**
     * Restitution coefficient.
     * @default 0.3
     */
    /**
     * Stiffness of the produced contact equations.
     * @default 1e7
     */
    /**
     * Relaxation time of the produced contact equations.
     * @default 3
     */
    /**
     * Stiffness of the produced friction equations.
     * @default 1e7
     */
    /**
     * Relaxation time of the produced friction equations
     * @default 3
     */
    constructor(m1, m2, options) {
      options = Utils.defaults(options, {
        friction: 0.3,
        restitution: 0.3,
        contactEquationStiffness: 1e7,
        contactEquationRelaxation: 3,
        frictionEquationStiffness: 1e7,
        frictionEquationRelaxation: 3
      });
      this.id = _ContactMaterial.idCounter++;
      this.materials = [m1, m2];
      this.friction = options.friction;
      this.restitution = options.restitution;
      this.contactEquationStiffness = options.contactEquationStiffness;
      this.contactEquationRelaxation = options.contactEquationRelaxation;
      this.frictionEquationStiffness = options.frictionEquationStiffness;
      this.frictionEquationRelaxation = options.frictionEquationRelaxation;
    }
  };
  ContactMaterial.idCounter = 0;
  var Material = class _Material {
    /**
     * Material name.
     * If options is a string, name will be set to that string.
     * @todo Deprecate this
     */
    /** Material id. */
    /**
     * Friction for this material.
     * If non-negative, it will be used instead of the friction given by ContactMaterials. If there's no matching ContactMaterial, the value from `defaultContactMaterial` in the World will be used.
     */
    /**
     * Restitution for this material.
     * If non-negative, it will be used instead of the restitution given by ContactMaterials. If there's no matching ContactMaterial, the value from `defaultContactMaterial` in the World will be used.
     */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      let name = "";
      if (typeof options === "string") {
        name = options;
        options = {};
      }
      this.name = name;
      this.id = _Material.idCounter++;
      this.friction = typeof options.friction !== "undefined" ? options.friction : -1;
      this.restitution = typeof options.restitution !== "undefined" ? options.restitution : -1;
    }
  };
  Material.idCounter = 0;
  var Spring = class {
    /**
     * Rest length of the spring. A number > 0.
     * @default 1
     */
    /**
     * Stiffness of the spring. A number >= 0.
     * @default 100
     */
    /**
     * Damping of the spring. A number >= 0.
     * @default 1
     */
    /**
     * First connected body.
     */
    /**
     * Second connected body.
     */
    /**
     * Anchor for bodyA in local bodyA coordinates.
     * Where to hook the spring to body A, in local body coordinates.
     * @default new Vec3()
     */
    /**
     * Anchor for bodyB in local bodyB coordinates.
     * Where to hook the spring to body B, in local body coordinates.
     * @default new Vec3()
     */
    constructor(bodyA, bodyB, options) {
      if (options === void 0) {
        options = {};
      }
      this.restLength = typeof options.restLength === "number" ? options.restLength : 1;
      this.stiffness = options.stiffness || 100;
      this.damping = options.damping || 1;
      this.bodyA = bodyA;
      this.bodyB = bodyB;
      this.localAnchorA = new Vec3();
      this.localAnchorB = new Vec3();
      if (options.localAnchorA) {
        this.localAnchorA.copy(options.localAnchorA);
      }
      if (options.localAnchorB) {
        this.localAnchorB.copy(options.localAnchorB);
      }
      if (options.worldAnchorA) {
        this.setWorldAnchorA(options.worldAnchorA);
      }
      if (options.worldAnchorB) {
        this.setWorldAnchorB(options.worldAnchorB);
      }
    }
    /**
     * Set the anchor point on body A, using world coordinates.
     */
    setWorldAnchorA(worldAnchorA) {
      this.bodyA.pointToLocalFrame(worldAnchorA, this.localAnchorA);
    }
    /**
     * Set the anchor point on body B, using world coordinates.
     */
    setWorldAnchorB(worldAnchorB) {
      this.bodyB.pointToLocalFrame(worldAnchorB, this.localAnchorB);
    }
    /**
     * Get the anchor point on body A, in world coordinates.
     * @param result The vector to store the result in.
     */
    getWorldAnchorA(result) {
      this.bodyA.pointToWorldFrame(this.localAnchorA, result);
    }
    /**
     * Get the anchor point on body B, in world coordinates.
     * @param result The vector to store the result in.
     */
    getWorldAnchorB(result) {
      this.bodyB.pointToWorldFrame(this.localAnchorB, result);
    }
    /**
     * Apply the spring force to the connected bodies.
     */
    applyForce() {
      const k = this.stiffness;
      const d = this.damping;
      const l = this.restLength;
      const bodyA = this.bodyA;
      const bodyB = this.bodyB;
      const r = applyForce_r;
      const r_unit = applyForce_r_unit;
      const u = applyForce_u;
      const f = applyForce_f;
      const tmp2 = applyForce_tmp;
      const worldAnchorA = applyForce_worldAnchorA;
      const worldAnchorB = applyForce_worldAnchorB;
      const ri = applyForce_ri;
      const rj = applyForce_rj;
      const ri_x_f = applyForce_ri_x_f;
      const rj_x_f = applyForce_rj_x_f;
      this.getWorldAnchorA(worldAnchorA);
      this.getWorldAnchorB(worldAnchorB);
      worldAnchorA.vsub(bodyA.position, ri);
      worldAnchorB.vsub(bodyB.position, rj);
      worldAnchorB.vsub(worldAnchorA, r);
      const rlen = r.length();
      r_unit.copy(r);
      r_unit.normalize();
      bodyB.velocity.vsub(bodyA.velocity, u);
      bodyB.angularVelocity.cross(rj, tmp2);
      u.vadd(tmp2, u);
      bodyA.angularVelocity.cross(ri, tmp2);
      u.vsub(tmp2, u);
      r_unit.scale(-k * (rlen - l) - d * u.dot(r_unit), f);
      bodyA.force.vsub(f, bodyA.force);
      bodyB.force.vadd(f, bodyB.force);
      ri.cross(f, ri_x_f);
      rj.cross(f, rj_x_f);
      bodyA.torque.vsub(ri_x_f, bodyA.torque);
      bodyB.torque.vadd(rj_x_f, bodyB.torque);
    }
  };
  var applyForce_r = new Vec3();
  var applyForce_r_unit = new Vec3();
  var applyForce_u = new Vec3();
  var applyForce_f = new Vec3();
  var applyForce_worldAnchorA = new Vec3();
  var applyForce_worldAnchorB = new Vec3();
  var applyForce_ri = new Vec3();
  var applyForce_rj = new Vec3();
  var applyForce_ri_x_f = new Vec3();
  var applyForce_rj_x_f = new Vec3();
  var applyForce_tmp = new Vec3();
  var WheelInfo = class {
    /**
     * Max travel distance of the suspension, in meters.
     * @default 1
     */
    /**
     * Speed to apply to the wheel rotation when the wheel is sliding.
     * @default -0.1
     */
    /**
     * If the customSlidingRotationalSpeed should be used.
     * @default false
     */
    /**
     * sliding
     */
    /**
     * Connection point, defined locally in the chassis body frame.
     */
    /**
     * chassisConnectionPointWorld
     */
    /**
     * directionLocal
     */
    /**
     * directionWorld
     */
    /**
     * axleLocal
     */
    /**
     * axleWorld
     */
    /**
     * suspensionRestLength
     * @default 1
     */
    /**
     * suspensionMaxLength
     * @default 2
     */
    /**
     * radius
     * @default 1
     */
    /**
     * suspensionStiffness
     * @default 100
     */
    /**
     * dampingCompression
     * @default 10
     */
    /**
     * dampingRelaxation
     * @default 10
     */
    /**
     * frictionSlip
     * @default 10.5
     */
    /** forwardAcceleration */
    /** sideAcceleration */
    /**
     * steering
     * @default 0
     */
    /**
     * Rotation value, in radians.
     * @default 0
     */
    /**
     * deltaRotation
     * @default 0
     */
    /**
     * rollInfluence
     * @default 0.01
     */
    /**
     * maxSuspensionForce
     */
    /**
     * engineForce
     */
    /**
     * brake
     */
    /**
     * isFrontWheel
     * @default true
     */
    /**
     * clippedInvContactDotSuspension
     * @default 1
     */
    /**
     * suspensionRelativeVelocity
     * @default 0
     */
    /**
     * suspensionForce
     * @default 0
     */
    /**
     * slipInfo
     */
    /**
     * skidInfo
     * @default 0
     */
    /**
     * suspensionLength
     * @default 0
     */
    /**
     * sideImpulse
     */
    /**
     * forwardImpulse
     */
    /**
     * The result from raycasting.
     */
    /**
     * Wheel world transform.
     */
    /**
     * isInContact
     */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      options = Utils.defaults(options, {
        chassisConnectionPointLocal: new Vec3(),
        chassisConnectionPointWorld: new Vec3(),
        directionLocal: new Vec3(),
        directionWorld: new Vec3(),
        axleLocal: new Vec3(),
        axleWorld: new Vec3(),
        suspensionRestLength: 1,
        suspensionMaxLength: 2,
        radius: 1,
        suspensionStiffness: 100,
        dampingCompression: 10,
        dampingRelaxation: 10,
        frictionSlip: 10.5,
        forwardAcceleration: 1,
        sideAcceleration: 1,
        steering: 0,
        rotation: 0,
        deltaRotation: 0,
        rollInfluence: 0.01,
        maxSuspensionForce: Number.MAX_VALUE,
        isFrontWheel: true,
        clippedInvContactDotSuspension: 1,
        suspensionRelativeVelocity: 0,
        suspensionForce: 0,
        slipInfo: 0,
        skidInfo: 0,
        suspensionLength: 0,
        maxSuspensionTravel: 1,
        useCustomSlidingRotationalSpeed: false,
        customSlidingRotationalSpeed: -0.1
      });
      this.maxSuspensionTravel = options.maxSuspensionTravel;
      this.customSlidingRotationalSpeed = options.customSlidingRotationalSpeed;
      this.useCustomSlidingRotationalSpeed = options.useCustomSlidingRotationalSpeed;
      this.sliding = false;
      this.chassisConnectionPointLocal = options.chassisConnectionPointLocal.clone();
      this.chassisConnectionPointWorld = options.chassisConnectionPointWorld.clone();
      this.directionLocal = options.directionLocal.clone();
      this.directionWorld = options.directionWorld.clone();
      this.axleLocal = options.axleLocal.clone();
      this.axleWorld = options.axleWorld.clone();
      this.suspensionRestLength = options.suspensionRestLength;
      this.suspensionMaxLength = options.suspensionMaxLength;
      this.radius = options.radius;
      this.suspensionStiffness = options.suspensionStiffness;
      this.dampingCompression = options.dampingCompression;
      this.dampingRelaxation = options.dampingRelaxation;
      this.frictionSlip = options.frictionSlip;
      this.forwardAcceleration = options.forwardAcceleration;
      this.sideAcceleration = options.sideAcceleration;
      this.steering = 0;
      this.rotation = 0;
      this.deltaRotation = 0;
      this.rollInfluence = options.rollInfluence;
      this.maxSuspensionForce = options.maxSuspensionForce;
      this.engineForce = 0;
      this.brake = 0;
      this.isFrontWheel = options.isFrontWheel;
      this.clippedInvContactDotSuspension = 1;
      this.suspensionRelativeVelocity = 0;
      this.suspensionForce = 0;
      this.slipInfo = 0;
      this.skidInfo = 0;
      this.suspensionLength = 0;
      this.sideImpulse = 0;
      this.forwardImpulse = 0;
      this.raycastResult = new RaycastResult();
      this.worldTransform = new Transform();
      this.isInContact = false;
    }
    updateWheel(chassis) {
      const raycastResult = this.raycastResult;
      if (this.isInContact) {
        const project = raycastResult.hitNormalWorld.dot(raycastResult.directionWorld);
        raycastResult.hitPointWorld.vsub(chassis.position, relpos);
        chassis.getVelocityAtWorldPoint(relpos, chassis_velocity_at_contactPoint);
        const projVel = raycastResult.hitNormalWorld.dot(chassis_velocity_at_contactPoint);
        if (project >= -0.1) {
          this.suspensionRelativeVelocity = 0;
          this.clippedInvContactDotSuspension = 1 / 0.1;
        } else {
          const inv = -1 / project;
          this.suspensionRelativeVelocity = projVel * inv;
          this.clippedInvContactDotSuspension = inv;
        }
      } else {
        raycastResult.suspensionLength = this.suspensionRestLength;
        this.suspensionRelativeVelocity = 0;
        raycastResult.directionWorld.scale(-1, raycastResult.hitNormalWorld);
        this.clippedInvContactDotSuspension = 1;
      }
    }
  };
  var chassis_velocity_at_contactPoint = new Vec3();
  var relpos = new Vec3();
  var RaycastVehicle = class {
    /** The car chassis body. */
    /** The wheels. */
    /** Will be set to true if the car is sliding. */
    /** Index of the right axis. x=0, y=1, z=2 */
    /** Index of the forward axis. x=0, y=1, z=2 */
    /** Index of the up axis. x=0, y=1, z=2 */
    /** The constraints. */
    /** Optional pre-step callback. */
    /** Number of wheels on the ground. */
    constructor(options) {
      this.chassisBody = options.chassisBody;
      this.wheelInfos = [];
      this.sliding = false;
      this.world = null;
      this.indexRightAxis = typeof options.indexRightAxis !== "undefined" ? options.indexRightAxis : 2;
      this.indexForwardAxis = typeof options.indexForwardAxis !== "undefined" ? options.indexForwardAxis : 0;
      this.indexUpAxis = typeof options.indexUpAxis !== "undefined" ? options.indexUpAxis : 1;
      this.constraints = [];
      this.preStepCallback = () => {
      };
      this.currentVehicleSpeedKmHour = 0;
      this.numWheelsOnGround = 0;
    }
    /**
     * Add a wheel. For information about the options, see `WheelInfo`.
     */
    addWheel(options) {
      if (options === void 0) {
        options = {};
      }
      const info = new WheelInfo(options);
      const index = this.wheelInfos.length;
      this.wheelInfos.push(info);
      return index;
    }
    /**
     * Set the steering value of a wheel.
     */
    setSteeringValue(value, wheelIndex) {
      const wheel = this.wheelInfos[wheelIndex];
      wheel.steering = value;
    }
    /**
     * Set the wheel force to apply on one of the wheels each time step
     */
    applyEngineForce(value, wheelIndex) {
      this.wheelInfos[wheelIndex].engineForce = value;
    }
    /**
     * Set the braking force of a wheel
     */
    setBrake(brake, wheelIndex) {
      this.wheelInfos[wheelIndex].brake = brake;
    }
    /**
     * Add the vehicle including its constraints to the world.
     */
    addToWorld(world) {
      world.addBody(this.chassisBody);
      const that = this;
      this.preStepCallback = () => {
        that.updateVehicle(world.dt);
      };
      world.addEventListener("preStep", this.preStepCallback);
      this.world = world;
    }
    /**
     * Get one of the wheel axles, world-oriented.
     */
    getVehicleAxisWorld(axisIndex, result) {
      result.set(axisIndex === 0 ? 1 : 0, axisIndex === 1 ? 1 : 0, axisIndex === 2 ? 1 : 0);
      this.chassisBody.vectorToWorldFrame(result, result);
    }
    updateVehicle(timeStep) {
      const wheelInfos = this.wheelInfos;
      const numWheels = wheelInfos.length;
      const chassisBody = this.chassisBody;
      for (let i = 0; i < numWheels; i++) {
        this.updateWheelTransform(i);
      }
      this.currentVehicleSpeedKmHour = 3.6 * chassisBody.velocity.length();
      const forwardWorld = new Vec3();
      this.getVehicleAxisWorld(this.indexForwardAxis, forwardWorld);
      if (forwardWorld.dot(chassisBody.velocity) < 0) {
        this.currentVehicleSpeedKmHour *= -1;
      }
      for (let i = 0; i < numWheels; i++) {
        this.castRay(wheelInfos[i]);
      }
      this.updateSuspension(timeStep);
      const impulse = new Vec3();
      const relpos2 = new Vec3();
      for (let i = 0; i < numWheels; i++) {
        const wheel = wheelInfos[i];
        let suspensionForce = wheel.suspensionForce;
        if (suspensionForce > wheel.maxSuspensionForce) {
          suspensionForce = wheel.maxSuspensionForce;
        }
        wheel.raycastResult.hitNormalWorld.scale(suspensionForce * timeStep, impulse);
        wheel.raycastResult.hitPointWorld.vsub(chassisBody.position, relpos2);
        chassisBody.applyImpulse(impulse, relpos2);
      }
      this.updateFriction(timeStep);
      const hitNormalWorldScaledWithProj = new Vec3();
      const fwd = new Vec3();
      const vel = new Vec3();
      for (let i = 0; i < numWheels; i++) {
        const wheel = wheelInfos[i];
        chassisBody.getVelocityAtWorldPoint(wheel.chassisConnectionPointWorld, vel);
        let m = 1;
        switch (this.indexUpAxis) {
          case 1:
            m = -1;
            break;
        }
        if (wheel.isInContact) {
          this.getVehicleAxisWorld(this.indexForwardAxis, fwd);
          const proj = fwd.dot(wheel.raycastResult.hitNormalWorld);
          wheel.raycastResult.hitNormalWorld.scale(proj, hitNormalWorldScaledWithProj);
          fwd.vsub(hitNormalWorldScaledWithProj, fwd);
          const proj2 = fwd.dot(vel);
          wheel.deltaRotation = m * proj2 * timeStep / wheel.radius;
        }
        if ((wheel.sliding || !wheel.isInContact) && wheel.engineForce !== 0 && wheel.useCustomSlidingRotationalSpeed) {
          wheel.deltaRotation = (wheel.engineForce > 0 ? 1 : -1) * wheel.customSlidingRotationalSpeed * timeStep;
        }
        if (Math.abs(wheel.brake) > Math.abs(wheel.engineForce)) {
          wheel.deltaRotation = 0;
        }
        wheel.rotation += wheel.deltaRotation;
        wheel.deltaRotation *= 0.99;
      }
    }
    updateSuspension(deltaTime) {
      const chassisBody = this.chassisBody;
      const chassisMass = chassisBody.mass;
      const wheelInfos = this.wheelInfos;
      const numWheels = wheelInfos.length;
      for (let w_it = 0; w_it < numWheels; w_it++) {
        const wheel = wheelInfos[w_it];
        if (wheel.isInContact) {
          let force;
          const susp_length = wheel.suspensionRestLength;
          const current_length = wheel.suspensionLength;
          const length_diff = susp_length - current_length;
          force = wheel.suspensionStiffness * length_diff * wheel.clippedInvContactDotSuspension;
          const projected_rel_vel = wheel.suspensionRelativeVelocity;
          let susp_damping;
          if (projected_rel_vel < 0) {
            susp_damping = wheel.dampingCompression;
          } else {
            susp_damping = wheel.dampingRelaxation;
          }
          force -= susp_damping * projected_rel_vel;
          wheel.suspensionForce = force * chassisMass;
          if (wheel.suspensionForce < 0) {
            wheel.suspensionForce = 0;
          }
        } else {
          wheel.suspensionForce = 0;
        }
      }
    }
    /**
     * Remove the vehicle including its constraints from the world.
     */
    removeFromWorld(world) {
      this.constraints;
      world.removeBody(this.chassisBody);
      world.removeEventListener("preStep", this.preStepCallback);
      this.world = null;
    }
    castRay(wheel) {
      const rayvector = castRay_rayvector;
      const target = castRay_target;
      this.updateWheelTransformWorld(wheel);
      const chassisBody = this.chassisBody;
      let depth = -1;
      const raylen = wheel.suspensionRestLength + wheel.radius;
      wheel.directionWorld.scale(raylen, rayvector);
      const source = wheel.chassisConnectionPointWorld;
      source.vadd(rayvector, target);
      const raycastResult = wheel.raycastResult;
      raycastResult.reset();
      const oldState = chassisBody.collisionResponse;
      chassisBody.collisionResponse = false;
      this.world.rayTest(source, target, raycastResult);
      chassisBody.collisionResponse = oldState;
      const object = raycastResult.body;
      wheel.raycastResult.groundObject = 0;
      if (object) {
        depth = raycastResult.distance;
        wheel.raycastResult.hitNormalWorld = raycastResult.hitNormalWorld;
        wheel.isInContact = true;
        const hitDistance = raycastResult.distance;
        wheel.suspensionLength = hitDistance - wheel.radius;
        const minSuspensionLength = wheel.suspensionRestLength - wheel.maxSuspensionTravel;
        const maxSuspensionLength = wheel.suspensionRestLength + wheel.maxSuspensionTravel;
        if (wheel.suspensionLength < minSuspensionLength) {
          wheel.suspensionLength = minSuspensionLength;
        }
        if (wheel.suspensionLength > maxSuspensionLength) {
          wheel.suspensionLength = maxSuspensionLength;
          wheel.raycastResult.reset();
        }
        const denominator = wheel.raycastResult.hitNormalWorld.dot(wheel.directionWorld);
        const chassis_velocity_at_contactPoint2 = new Vec3();
        chassisBody.getVelocityAtWorldPoint(wheel.raycastResult.hitPointWorld, chassis_velocity_at_contactPoint2);
        const projVel = wheel.raycastResult.hitNormalWorld.dot(chassis_velocity_at_contactPoint2);
        if (denominator >= -0.1) {
          wheel.suspensionRelativeVelocity = 0;
          wheel.clippedInvContactDotSuspension = 1 / 0.1;
        } else {
          const inv = -1 / denominator;
          wheel.suspensionRelativeVelocity = projVel * inv;
          wheel.clippedInvContactDotSuspension = inv;
        }
      } else {
        wheel.suspensionLength = wheel.suspensionRestLength + 0 * wheel.maxSuspensionTravel;
        wheel.suspensionRelativeVelocity = 0;
        wheel.directionWorld.scale(-1, wheel.raycastResult.hitNormalWorld);
        wheel.clippedInvContactDotSuspension = 1;
      }
      return depth;
    }
    updateWheelTransformWorld(wheel) {
      wheel.isInContact = false;
      const chassisBody = this.chassisBody;
      chassisBody.pointToWorldFrame(wheel.chassisConnectionPointLocal, wheel.chassisConnectionPointWorld);
      chassisBody.vectorToWorldFrame(wheel.directionLocal, wheel.directionWorld);
      chassisBody.vectorToWorldFrame(wheel.axleLocal, wheel.axleWorld);
    }
    /**
     * Update one of the wheel transform.
     * Note when rendering wheels: during each step, wheel transforms are updated BEFORE the chassis; ie. their position becomes invalid after the step. Thus when you render wheels, you must update wheel transforms before rendering them. See raycastVehicle demo for an example.
     * @param wheelIndex The wheel index to update.
     */
    updateWheelTransform(wheelIndex) {
      const up = tmpVec4;
      const right = tmpVec5;
      const fwd = tmpVec6;
      const wheel = this.wheelInfos[wheelIndex];
      this.updateWheelTransformWorld(wheel);
      wheel.directionLocal.scale(-1, up);
      right.copy(wheel.axleLocal);
      up.cross(right, fwd);
      fwd.normalize();
      right.normalize();
      const steering = wheel.steering;
      const steeringOrn = new Quaternion();
      steeringOrn.setFromAxisAngle(up, steering);
      const rotatingOrn = new Quaternion();
      rotatingOrn.setFromAxisAngle(right, wheel.rotation);
      const q = wheel.worldTransform.quaternion;
      this.chassisBody.quaternion.mult(steeringOrn, q);
      q.mult(rotatingOrn, q);
      q.normalize();
      const p = wheel.worldTransform.position;
      p.copy(wheel.directionWorld);
      p.scale(wheel.suspensionLength, p);
      p.vadd(wheel.chassisConnectionPointWorld, p);
    }
    /**
     * Get the world transform of one of the wheels
     */
    getWheelTransformWorld(wheelIndex) {
      return this.wheelInfos[wheelIndex].worldTransform;
    }
    updateFriction(timeStep) {
      const surfNormalWS_scaled_proj = updateFriction_surfNormalWS_scaled_proj;
      const wheelInfos = this.wheelInfos;
      const numWheels = wheelInfos.length;
      const chassisBody = this.chassisBody;
      const forwardWS = updateFriction_forwardWS;
      const axle = updateFriction_axle;
      this.numWheelsOnGround = 0;
      for (let i = 0; i < numWheels; i++) {
        const wheel = wheelInfos[i];
        const groundObject = wheel.raycastResult.body;
        if (groundObject) {
          this.numWheelsOnGround++;
        }
        wheel.sideImpulse = 0;
        wheel.forwardImpulse = 0;
        if (!forwardWS[i]) {
          forwardWS[i] = new Vec3();
        }
        if (!axle[i]) {
          axle[i] = new Vec3();
        }
      }
      for (let i = 0; i < numWheels; i++) {
        const wheel = wheelInfos[i];
        const groundObject = wheel.raycastResult.body;
        if (groundObject) {
          const axlei = axle[i];
          const wheelTrans = this.getWheelTransformWorld(i);
          wheelTrans.vectorToWorldFrame(directions[this.indexRightAxis], axlei);
          const surfNormalWS = wheel.raycastResult.hitNormalWorld;
          const proj = axlei.dot(surfNormalWS);
          surfNormalWS.scale(proj, surfNormalWS_scaled_proj);
          axlei.vsub(surfNormalWS_scaled_proj, axlei);
          axlei.normalize();
          surfNormalWS.cross(axlei, forwardWS[i]);
          forwardWS[i].normalize();
          wheel.sideImpulse = resolveSingleBilateral(chassisBody, wheel.raycastResult.hitPointWorld, groundObject, wheel.raycastResult.hitPointWorld, axlei);
          wheel.sideImpulse *= sideFrictionStiffness2;
        }
      }
      const sideFactor = 1;
      const fwdFactor = 0.5;
      this.sliding = false;
      for (let i = 0; i < numWheels; i++) {
        const wheel = wheelInfos[i];
        const groundObject = wheel.raycastResult.body;
        let rollingFriction = 0;
        wheel.slipInfo = 1;
        if (groundObject) {
          const defaultRollingFrictionImpulse = 0;
          const maxImpulse = wheel.brake ? wheel.brake : defaultRollingFrictionImpulse;
          rollingFriction = calcRollingFriction(chassisBody, groundObject, wheel.raycastResult.hitPointWorld, forwardWS[i], maxImpulse);
          rollingFriction += wheel.engineForce * timeStep;
          const factor = maxImpulse / rollingFriction;
          wheel.slipInfo *= factor;
        }
        wheel.forwardImpulse = 0;
        wheel.skidInfo = 1;
        if (groundObject) {
          wheel.skidInfo = 1;
          const maximp = wheel.suspensionForce * timeStep * wheel.frictionSlip;
          const maximpSide = maximp;
          const maximpSquared = maximp * maximpSide;
          wheel.forwardImpulse = rollingFriction;
          const x = wheel.forwardImpulse * fwdFactor / wheel.forwardAcceleration;
          const y = wheel.sideImpulse * sideFactor / wheel.sideAcceleration;
          const impulseSquared = x * x + y * y;
          wheel.sliding = false;
          if (impulseSquared > maximpSquared) {
            this.sliding = true;
            wheel.sliding = true;
            const factor = maximp / Math.sqrt(impulseSquared);
            wheel.skidInfo *= factor;
          }
        }
      }
      if (this.sliding) {
        for (let i = 0; i < numWheels; i++) {
          const wheel = wheelInfos[i];
          if (wheel.sideImpulse !== 0) {
            if (wheel.skidInfo < 1) {
              wheel.forwardImpulse *= wheel.skidInfo;
              wheel.sideImpulse *= wheel.skidInfo;
            }
          }
        }
      }
      for (let i = 0; i < numWheels; i++) {
        const wheel = wheelInfos[i];
        const rel_pos = new Vec3();
        wheel.raycastResult.hitPointWorld.vsub(chassisBody.position, rel_pos);
        if (wheel.forwardImpulse !== 0) {
          const impulse = new Vec3();
          forwardWS[i].scale(wheel.forwardImpulse, impulse);
          chassisBody.applyImpulse(impulse, rel_pos);
        }
        if (wheel.sideImpulse !== 0) {
          const groundObject = wheel.raycastResult.body;
          const rel_pos2 = new Vec3();
          wheel.raycastResult.hitPointWorld.vsub(groundObject.position, rel_pos2);
          const sideImp = new Vec3();
          axle[i].scale(wheel.sideImpulse, sideImp);
          chassisBody.vectorToLocalFrame(rel_pos, rel_pos);
          rel_pos["xyz"[this.indexUpAxis]] *= wheel.rollInfluence;
          chassisBody.vectorToWorldFrame(rel_pos, rel_pos);
          chassisBody.applyImpulse(sideImp, rel_pos);
          sideImp.scale(-1, sideImp);
          groundObject.applyImpulse(sideImp, rel_pos2);
        }
      }
    }
  };
  new Vec3();
  new Vec3();
  new Vec3();
  var tmpVec4 = new Vec3();
  var tmpVec5 = new Vec3();
  var tmpVec6 = new Vec3();
  new Ray();
  new Vec3();
  var castRay_rayvector = new Vec3();
  var castRay_target = new Vec3();
  var directions = [new Vec3(1, 0, 0), new Vec3(0, 1, 0), new Vec3(0, 0, 1)];
  var updateFriction_surfNormalWS_scaled_proj = new Vec3();
  var updateFriction_axle = [];
  var updateFriction_forwardWS = [];
  var sideFrictionStiffness2 = 1;
  var calcRollingFriction_vel1 = new Vec3();
  var calcRollingFriction_vel2 = new Vec3();
  var calcRollingFriction_vel = new Vec3();
  function calcRollingFriction(body0, body1, frictionPosWorld, frictionDirectionWorld, maxImpulse) {
    let j1 = 0;
    const contactPosWorld = frictionPosWorld;
    const vel1 = calcRollingFriction_vel1;
    const vel2 = calcRollingFriction_vel2;
    const vel = calcRollingFriction_vel;
    body0.getVelocityAtWorldPoint(contactPosWorld, vel1);
    body1.getVelocityAtWorldPoint(contactPosWorld, vel2);
    vel1.vsub(vel2, vel);
    const vrel = frictionDirectionWorld.dot(vel);
    const denom0 = computeImpulseDenominator(body0, frictionPosWorld, frictionDirectionWorld);
    const denom1 = computeImpulseDenominator(body1, frictionPosWorld, frictionDirectionWorld);
    const relaxation = 1;
    const jacDiagABInv = relaxation / (denom0 + denom1);
    j1 = -vrel * jacDiagABInv;
    if (maxImpulse < j1) {
      j1 = maxImpulse;
    }
    if (j1 < -maxImpulse) {
      j1 = -maxImpulse;
    }
    return j1;
  }
  var computeImpulseDenominator_r0 = new Vec3();
  var computeImpulseDenominator_c0 = new Vec3();
  var computeImpulseDenominator_vec = new Vec3();
  var computeImpulseDenominator_m = new Vec3();
  function computeImpulseDenominator(body, pos, normal) {
    const r0 = computeImpulseDenominator_r0;
    const c0 = computeImpulseDenominator_c0;
    const vec = computeImpulseDenominator_vec;
    const m = computeImpulseDenominator_m;
    pos.vsub(body.position, r0);
    r0.cross(normal, c0);
    body.invInertiaWorld.vmult(c0, m);
    m.cross(r0, vec);
    return body.invMass + normal.dot(vec);
  }
  var resolveSingleBilateral_vel1 = new Vec3();
  var resolveSingleBilateral_vel2 = new Vec3();
  var resolveSingleBilateral_vel = new Vec3();
  function resolveSingleBilateral(body1, pos1, body2, pos2, normal) {
    const normalLenSqr = normal.lengthSquared();
    if (normalLenSqr > 1.1) {
      return 0;
    }
    const vel1 = resolveSingleBilateral_vel1;
    const vel2 = resolveSingleBilateral_vel2;
    const vel = resolveSingleBilateral_vel;
    body1.getVelocityAtWorldPoint(pos1, vel1);
    body2.getVelocityAtWorldPoint(pos2, vel2);
    vel1.vsub(vel2, vel);
    const rel_vel = normal.dot(vel);
    const contactDamping = 0.2;
    const massTerm = 1 / (body1.invMass + body2.invMass);
    const impulse = -contactDamping * rel_vel * massTerm;
    return impulse;
  }
  var Sphere = class extends Shape {
    /**
     * The radius of the sphere.
     */
    /**
     *
     * @param radius The radius of the sphere, a non-negative number.
     */
    constructor(radius) {
      super({
        type: Shape.types.SPHERE
      });
      this.radius = radius !== void 0 ? radius : 1;
      if (this.radius < 0) {
        throw new Error("The sphere radius cannot be negative.");
      }
      this.updateBoundingSphereRadius();
    }
    /** calculateLocalInertia */
    calculateLocalInertia(mass, target) {
      if (target === void 0) {
        target = new Vec3();
      }
      const I = 2 * mass * this.radius * this.radius / 5;
      target.x = I;
      target.y = I;
      target.z = I;
      return target;
    }
    /** volume */
    volume() {
      return 4 * Math.PI * Math.pow(this.radius, 3) / 3;
    }
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = this.radius;
    }
    calculateWorldAABB(pos, quat, min, max) {
      const r = this.radius;
      const axes = ["x", "y", "z"];
      for (let i = 0; i < axes.length; i++) {
        const ax = axes[i];
        min[ax] = pos[ax] - r;
        max[ax] = pos[ax] + r;
      }
    }
  };
  var RigidVehicle = class {
    /**
     * The bodies of the wheels.
     */
    /**
     * The chassis body.
     */
    /**
     * The constraints.
     */
    /**
     * The wheel axes.
     */
    /**
     * The wheel forces.
     */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      this.wheelBodies = [];
      this.coordinateSystem = typeof options.coordinateSystem !== "undefined" ? options.coordinateSystem.clone() : new Vec3(1, 2, 3);
      if (options.chassisBody) {
        this.chassisBody = options.chassisBody;
      } else {
        this.chassisBody = new Body({
          mass: 1,
          shape: new Box(new Vec3(5, 0.5, 2))
        });
      }
      this.constraints = [];
      this.wheelAxes = [];
      this.wheelForces = [];
    }
    /**
     * Add a wheel
     */
    addWheel(options) {
      if (options === void 0) {
        options = {};
      }
      let wheelBody;
      if (options.body) {
        wheelBody = options.body;
      } else {
        wheelBody = new Body({
          mass: 1,
          shape: new Sphere(1.2)
        });
      }
      this.wheelBodies.push(wheelBody);
      this.wheelForces.push(0);
      const position = typeof options.position !== "undefined" ? options.position.clone() : new Vec3();
      const worldPosition = new Vec3();
      this.chassisBody.pointToWorldFrame(position, worldPosition);
      wheelBody.position.set(worldPosition.x, worldPosition.y, worldPosition.z);
      const axis = typeof options.axis !== "undefined" ? options.axis.clone() : new Vec3(0, 0, 1);
      this.wheelAxes.push(axis);
      const hingeConstraint = new HingeConstraint(this.chassisBody, wheelBody, {
        pivotA: position,
        axisA: axis,
        pivotB: Vec3.ZERO,
        axisB: axis,
        collideConnected: false
      });
      this.constraints.push(hingeConstraint);
      return this.wheelBodies.length - 1;
    }
    /**
     * Set the steering value of a wheel.
     * @todo check coordinateSystem
     */
    setSteeringValue(value, wheelIndex) {
      const axis = this.wheelAxes[wheelIndex];
      const c2 = Math.cos(value);
      const s = Math.sin(value);
      const x = axis.x;
      const z = axis.z;
      this.constraints[wheelIndex].axisA.set(-c2 * x + s * z, 0, s * x + c2 * z);
    }
    /**
     * Set the target rotational speed of the hinge constraint.
     */
    setMotorSpeed(value, wheelIndex) {
      const hingeConstraint = this.constraints[wheelIndex];
      hingeConstraint.enableMotor();
      hingeConstraint.motorTargetVelocity = value;
    }
    /**
     * Set the target rotational speed of the hinge constraint.
     */
    disableMotor(wheelIndex) {
      const hingeConstraint = this.constraints[wheelIndex];
      hingeConstraint.disableMotor();
    }
    /**
     * Set the wheel force to apply on one of the wheels each time step
     */
    setWheelForce(value, wheelIndex) {
      this.wheelForces[wheelIndex] = value;
    }
    /**
     * Apply a torque on one of the wheels.
     */
    applyWheelForce(value, wheelIndex) {
      const axis = this.wheelAxes[wheelIndex];
      const wheelBody = this.wheelBodies[wheelIndex];
      const bodyTorque = wheelBody.torque;
      axis.scale(value, torque);
      wheelBody.vectorToWorldFrame(torque, torque);
      bodyTorque.vadd(torque, bodyTorque);
    }
    /**
     * Add the vehicle including its constraints to the world.
     */
    addToWorld(world) {
      const constraints = this.constraints;
      const bodies = this.wheelBodies.concat([this.chassisBody]);
      for (let i = 0; i < bodies.length; i++) {
        world.addBody(bodies[i]);
      }
      for (let i = 0; i < constraints.length; i++) {
        world.addConstraint(constraints[i]);
      }
      world.addEventListener("preStep", this._update.bind(this));
    }
    _update() {
      const wheelForces = this.wheelForces;
      for (let i = 0; i < wheelForces.length; i++) {
        this.applyWheelForce(wheelForces[i], i);
      }
    }
    /**
     * Remove the vehicle including its constraints from the world.
     */
    removeFromWorld(world) {
      const constraints = this.constraints;
      const bodies = this.wheelBodies.concat([this.chassisBody]);
      for (let i = 0; i < bodies.length; i++) {
        world.removeBody(bodies[i]);
      }
      for (let i = 0; i < constraints.length; i++) {
        world.removeConstraint(constraints[i]);
      }
    }
    /**
     * Get current rotational velocity of a wheel
     */
    getWheelSpeed(wheelIndex) {
      const axis = this.wheelAxes[wheelIndex];
      const wheelBody = this.wheelBodies[wheelIndex];
      const w = wheelBody.angularVelocity;
      this.chassisBody.vectorToWorldFrame(axis, worldAxis);
      return w.dot(worldAxis);
    }
  };
  var torque = new Vec3();
  var worldAxis = new Vec3();
  var SPHSystem = class {
    /**
     * The particles array.
     */
    /**
     * Density of the system (kg/m3).
     * @default 1
     */
    /**
     * Distance below which two particles are considered to be neighbors.
     * It should be adjusted so there are about 15-20 neighbor particles within this radius.
     * @default 1
     */
    /**
     * @default 1
     */
    /**
     * Viscosity of the system.
     * @default 0.01
     */
    /**
     * @default 0.000001
     */
    constructor() {
      this.particles = [];
      this.density = 1;
      this.smoothingRadius = 1;
      this.speedOfSound = 1;
      this.viscosity = 0.01;
      this.eps = 1e-6;
      this.pressures = [];
      this.densities = [];
      this.neighbors = [];
    }
    /**
     * Add a particle to the system.
     */
    add(particle) {
      this.particles.push(particle);
      if (this.neighbors.length < this.particles.length) {
        this.neighbors.push([]);
      }
    }
    /**
     * Remove a particle from the system.
     */
    remove(particle) {
      const idx = this.particles.indexOf(particle);
      if (idx !== -1) {
        this.particles.splice(idx, 1);
        if (this.neighbors.length > this.particles.length) {
          this.neighbors.pop();
        }
      }
    }
    /**
     * Get neighbors within smoothing volume, save in the array neighbors
     */
    getNeighbors(particle, neighbors) {
      const N = this.particles.length;
      const id = particle.id;
      const R2 = this.smoothingRadius * this.smoothingRadius;
      const dist = SPHSystem_getNeighbors_dist;
      for (let i = 0; i !== N; i++) {
        const p = this.particles[i];
        p.position.vsub(particle.position, dist);
        if (id !== p.id && dist.lengthSquared() < R2) {
          neighbors.push(p);
        }
      }
    }
    update() {
      const N = this.particles.length;
      const dist = SPHSystem_update_dist;
      const cs = this.speedOfSound;
      const eps = this.eps;
      for (let i = 0; i !== N; i++) {
        const p = this.particles[i];
        const neighbors = this.neighbors[i];
        neighbors.length = 0;
        this.getNeighbors(p, neighbors);
        neighbors.push(this.particles[i]);
        const numNeighbors = neighbors.length;
        let sum = 0;
        for (let j = 0; j !== numNeighbors; j++) {
          p.position.vsub(neighbors[j].position, dist);
          const len = dist.length();
          const weight = this.w(len);
          sum += neighbors[j].mass * weight;
        }
        this.densities[i] = sum;
        this.pressures[i] = cs * cs * (this.densities[i] - this.density);
      }
      const a_pressure = SPHSystem_update_a_pressure;
      const a_visc = SPHSystem_update_a_visc;
      const gradW = SPHSystem_update_gradW;
      const r_vec = SPHSystem_update_r_vec;
      const u = SPHSystem_update_u;
      for (let i = 0; i !== N; i++) {
        const particle = this.particles[i];
        a_pressure.set(0, 0, 0);
        a_visc.set(0, 0, 0);
        let Pij;
        let nabla;
        const neighbors = this.neighbors[i];
        const numNeighbors = neighbors.length;
        for (let j = 0; j !== numNeighbors; j++) {
          const neighbor = neighbors[j];
          particle.position.vsub(neighbor.position, r_vec);
          const r = r_vec.length();
          Pij = -neighbor.mass * (this.pressures[i] / (this.densities[i] * this.densities[i] + eps) + this.pressures[j] / (this.densities[j] * this.densities[j] + eps));
          this.gradw(r_vec, gradW);
          gradW.scale(Pij, gradW);
          a_pressure.vadd(gradW, a_pressure);
          neighbor.velocity.vsub(particle.velocity, u);
          u.scale(1 / (1e-4 + this.densities[i] * this.densities[j]) * this.viscosity * neighbor.mass, u);
          nabla = this.nablaw(r);
          u.scale(nabla, u);
          a_visc.vadd(u, a_visc);
        }
        a_visc.scale(particle.mass, a_visc);
        a_pressure.scale(particle.mass, a_pressure);
        particle.force.vadd(a_visc, particle.force);
        particle.force.vadd(a_pressure, particle.force);
      }
    }
    // Calculate the weight using the W(r) weightfunction
    w(r) {
      const h = this.smoothingRadius;
      return 315 / (64 * Math.PI * h ** 9) * (h * h - r * r) ** 3;
    }
    // calculate gradient of the weight function
    gradw(rVec, resultVec) {
      const r = rVec.length();
      const h = this.smoothingRadius;
      rVec.scale(945 / (32 * Math.PI * h ** 9) * (h * h - r * r) ** 2, resultVec);
    }
    // Calculate nabla(W)
    nablaw(r) {
      const h = this.smoothingRadius;
      const nabla = 945 / (32 * Math.PI * h ** 9) * (h * h - r * r) * (7 * r * r - 3 * h * h);
      return nabla;
    }
  };
  var SPHSystem_getNeighbors_dist = new Vec3();
  var SPHSystem_update_dist = new Vec3();
  var SPHSystem_update_a_pressure = new Vec3();
  var SPHSystem_update_a_visc = new Vec3();
  var SPHSystem_update_gradW = new Vec3();
  var SPHSystem_update_r_vec = new Vec3();
  var SPHSystem_update_u = new Vec3();
  var Cylinder = class extends ConvexPolyhedron {
    /** The radius of the top of the Cylinder. */
    /** The radius of the bottom of the Cylinder. */
    /** The height of the Cylinder. */
    /** The number of segments to build the cylinder out of. */
    /**
     * @param radiusTop The radius of the top of the Cylinder.
     * @param radiusBottom The radius of the bottom of the Cylinder.
     * @param height The height of the Cylinder.
     * @param numSegments The number of segments to build the cylinder out of.
     */
    constructor(radiusTop, radiusBottom, height, numSegments) {
      if (radiusTop === void 0) {
        radiusTop = 1;
      }
      if (radiusBottom === void 0) {
        radiusBottom = 1;
      }
      if (height === void 0) {
        height = 1;
      }
      if (numSegments === void 0) {
        numSegments = 8;
      }
      if (radiusTop < 0) {
        throw new Error("The cylinder radiusTop cannot be negative.");
      }
      if (radiusBottom < 0) {
        throw new Error("The cylinder radiusBottom cannot be negative.");
      }
      const N = numSegments;
      const vertices = [];
      const axes = [];
      const faces = [];
      const bottomface = [];
      const topface = [];
      const cos = Math.cos;
      const sin = Math.sin;
      vertices.push(new Vec3(-radiusBottom * sin(0), -height * 0.5, radiusBottom * cos(0)));
      bottomface.push(0);
      vertices.push(new Vec3(-radiusTop * sin(0), height * 0.5, radiusTop * cos(0)));
      topface.push(1);
      for (let i = 0; i < N; i++) {
        const theta = 2 * Math.PI / N * (i + 1);
        const thetaN = 2 * Math.PI / N * (i + 0.5);
        if (i < N - 1) {
          vertices.push(new Vec3(-radiusBottom * sin(theta), -height * 0.5, radiusBottom * cos(theta)));
          bottomface.push(2 * i + 2);
          vertices.push(new Vec3(-radiusTop * sin(theta), height * 0.5, radiusTop * cos(theta)));
          topface.push(2 * i + 3);
          faces.push([2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2]);
        } else {
          faces.push([2 * i, 2 * i + 1, 1, 0]);
        }
        if (N % 2 === 1 || i < N / 2) {
          axes.push(new Vec3(-sin(thetaN), 0, cos(thetaN)));
        }
      }
      faces.push(bottomface);
      axes.push(new Vec3(0, 1, 0));
      const temp = [];
      for (let i = 0; i < topface.length; i++) {
        temp.push(topface[topface.length - i - 1]);
      }
      faces.push(temp);
      super({
        vertices,
        faces,
        axes
      });
      this.type = Shape.types.CYLINDER;
      this.radiusTop = radiusTop;
      this.radiusBottom = radiusBottom;
      this.height = height;
      this.numSegments = numSegments;
    }
  };
  var Particle = class extends Shape {
    constructor() {
      super({
        type: Shape.types.PARTICLE
      });
    }
    /**
     * calculateLocalInertia
     */
    calculateLocalInertia(mass, target) {
      if (target === void 0) {
        target = new Vec3();
      }
      target.set(0, 0, 0);
      return target;
    }
    volume() {
      return 0;
    }
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = 0;
    }
    calculateWorldAABB(pos, quat, min, max) {
      min.copy(pos);
      max.copy(pos);
    }
  };
  var Plane = class extends Shape {
    /** worldNormal */
    /** worldNormalNeedsUpdate */
    constructor() {
      super({
        type: Shape.types.PLANE
      });
      this.worldNormal = new Vec3();
      this.worldNormalNeedsUpdate = true;
      this.boundingSphereRadius = Number.MAX_VALUE;
    }
    /** computeWorldNormal */
    computeWorldNormal(quat) {
      const n = this.worldNormal;
      n.set(0, 0, 1);
      quat.vmult(n, n);
      this.worldNormalNeedsUpdate = false;
    }
    calculateLocalInertia(mass, target) {
      if (target === void 0) {
        target = new Vec3();
      }
      return target;
    }
    volume() {
      return (
        // The plane is infinite...
        Number.MAX_VALUE
      );
    }
    calculateWorldAABB(pos, quat, min, max) {
      tempNormal.set(0, 0, 1);
      quat.vmult(tempNormal, tempNormal);
      const maxVal = Number.MAX_VALUE;
      min.set(-maxVal, -maxVal, -maxVal);
      max.set(maxVal, maxVal, maxVal);
      if (tempNormal.x === 1) {
        max.x = pos.x;
      } else if (tempNormal.x === -1) {
        min.x = pos.x;
      }
      if (tempNormal.y === 1) {
        max.y = pos.y;
      } else if (tempNormal.y === -1) {
        min.y = pos.y;
      }
      if (tempNormal.z === 1) {
        max.z = pos.z;
      } else if (tempNormal.z === -1) {
        min.z = pos.z;
      }
    }
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = Number.MAX_VALUE;
    }
  };
  var tempNormal = new Vec3();
  var Heightfield = class extends Shape {
    /**
     * An array of numbers, or height values, that are spread out along the x axis.
     */
    /**
     * Max value of the data points in the data array.
     */
    /**
     * Minimum value of the data points in the data array.
     */
    /**
     * World spacing between the data points in X and Y direction.
     * @todo elementSizeX and Y
     * @default 1
     */
    /**
     * @default true
     */
    /**
     * @param data An array of numbers, or height values, that are spread out along the x axis.
     */
    constructor(data, options) {
      if (options === void 0) {
        options = {};
      }
      options = Utils.defaults(options, {
        maxValue: null,
        minValue: null,
        elementSize: 1
      });
      super({
        type: Shape.types.HEIGHTFIELD
      });
      this.data = data;
      this.maxValue = options.maxValue;
      this.minValue = options.minValue;
      this.elementSize = options.elementSize;
      if (options.minValue === null) {
        this.updateMinValue();
      }
      if (options.maxValue === null) {
        this.updateMaxValue();
      }
      this.cacheEnabled = true;
      this.pillarConvex = new ConvexPolyhedron();
      this.pillarOffset = new Vec3();
      this.updateBoundingSphereRadius();
      this._cachedPillars = {};
    }
    /**
     * Call whenever you change the data array.
     */
    update() {
      this._cachedPillars = {};
    }
    /**
     * Update the `minValue` property
     */
    updateMinValue() {
      const data = this.data;
      let minValue = data[0][0];
      for (let i = 0; i !== data.length; i++) {
        for (let j = 0; j !== data[i].length; j++) {
          const v = data[i][j];
          if (v < minValue) {
            minValue = v;
          }
        }
      }
      this.minValue = minValue;
    }
    /**
     * Update the `maxValue` property
     */
    updateMaxValue() {
      const data = this.data;
      let maxValue = data[0][0];
      for (let i = 0; i !== data.length; i++) {
        for (let j = 0; j !== data[i].length; j++) {
          const v = data[i][j];
          if (v > maxValue) {
            maxValue = v;
          }
        }
      }
      this.maxValue = maxValue;
    }
    /**
     * Set the height value at an index. Don't forget to update maxValue and minValue after you're done.
     */
    setHeightValueAtIndex(xi, yi, value) {
      const data = this.data;
      data[xi][yi] = value;
      this.clearCachedConvexTrianglePillar(xi, yi, false);
      if (xi > 0) {
        this.clearCachedConvexTrianglePillar(xi - 1, yi, true);
        this.clearCachedConvexTrianglePillar(xi - 1, yi, false);
      }
      if (yi > 0) {
        this.clearCachedConvexTrianglePillar(xi, yi - 1, true);
        this.clearCachedConvexTrianglePillar(xi, yi - 1, false);
      }
      if (yi > 0 && xi > 0) {
        this.clearCachedConvexTrianglePillar(xi - 1, yi - 1, true);
      }
    }
    /**
     * Get max/min in a rectangle in the matrix data
     * @param result An array to store the results in.
     * @return The result array, if it was passed in. Minimum will be at position 0 and max at 1.
     */
    getRectMinMax(iMinX, iMinY, iMaxX, iMaxY, result) {
      if (result === void 0) {
        result = [];
      }
      const data = this.data;
      let max = this.minValue;
      for (let i = iMinX; i <= iMaxX; i++) {
        for (let j = iMinY; j <= iMaxY; j++) {
          const height = data[i][j];
          if (height > max) {
            max = height;
          }
        }
      }
      result[0] = this.minValue;
      result[1] = max;
    }
    /**
     * Get the index of a local position on the heightfield. The indexes indicate the rectangles, so if your terrain is made of N x N height data points, you will have rectangle indexes ranging from 0 to N-1.
     * @param result Two-element array
     * @param clamp If the position should be clamped to the heightfield edge.
     */
    getIndexOfPosition(x, y, result, clamp) {
      const w = this.elementSize;
      const data = this.data;
      let xi = Math.floor(x / w);
      let yi = Math.floor(y / w);
      result[0] = xi;
      result[1] = yi;
      if (clamp) {
        if (xi < 0) {
          xi = 0;
        }
        if (yi < 0) {
          yi = 0;
        }
        if (xi >= data.length - 1) {
          xi = data.length - 1;
        }
        if (yi >= data[0].length - 1) {
          yi = data[0].length - 1;
        }
      }
      if (xi < 0 || yi < 0 || xi >= data.length - 1 || yi >= data[0].length - 1) {
        return false;
      }
      return true;
    }
    getTriangleAt(x, y, edgeClamp, a2, b2, c2) {
      const idx = getHeightAt_idx;
      this.getIndexOfPosition(x, y, idx, edgeClamp);
      let xi = idx[0];
      let yi = idx[1];
      const data = this.data;
      if (edgeClamp) {
        xi = Math.min(data.length - 2, Math.max(0, xi));
        yi = Math.min(data[0].length - 2, Math.max(0, yi));
      }
      const elementSize = this.elementSize;
      const lowerDist2 = (x / elementSize - xi) ** 2 + (y / elementSize - yi) ** 2;
      const upperDist2 = (x / elementSize - (xi + 1)) ** 2 + (y / elementSize - (yi + 1)) ** 2;
      const upper = lowerDist2 > upperDist2;
      this.getTriangle(xi, yi, upper, a2, b2, c2);
      return upper;
    }
    getNormalAt(x, y, edgeClamp, result) {
      const a2 = getNormalAt_a;
      const b2 = getNormalAt_b;
      const c2 = getNormalAt_c;
      const e0 = getNormalAt_e0;
      const e1 = getNormalAt_e1;
      this.getTriangleAt(x, y, edgeClamp, a2, b2, c2);
      b2.vsub(a2, e0);
      c2.vsub(a2, e1);
      e0.cross(e1, result);
      result.normalize();
    }
    /**
     * Get an AABB of a square in the heightfield
     * @param xi
     * @param yi
     * @param result
     */
    getAabbAtIndex(xi, yi, _ref) {
      let {
        lowerBound,
        upperBound
      } = _ref;
      const data = this.data;
      const elementSize = this.elementSize;
      lowerBound.set(xi * elementSize, yi * elementSize, data[xi][yi]);
      upperBound.set((xi + 1) * elementSize, (yi + 1) * elementSize, data[xi + 1][yi + 1]);
    }
    /**
     * Get the height in the heightfield at a given position
     */
    getHeightAt(x, y, edgeClamp) {
      const data = this.data;
      const a2 = getHeightAt_a;
      const b2 = getHeightAt_b;
      const c2 = getHeightAt_c;
      const idx = getHeightAt_idx;
      this.getIndexOfPosition(x, y, idx, edgeClamp);
      let xi = idx[0];
      let yi = idx[1];
      if (edgeClamp) {
        xi = Math.min(data.length - 2, Math.max(0, xi));
        yi = Math.min(data[0].length - 2, Math.max(0, yi));
      }
      const upper = this.getTriangleAt(x, y, edgeClamp, a2, b2, c2);
      barycentricWeights(x, y, a2.x, a2.y, b2.x, b2.y, c2.x, c2.y, getHeightAt_weights);
      const w = getHeightAt_weights;
      if (upper) {
        return data[xi + 1][yi + 1] * w.x + data[xi][yi + 1] * w.y + data[xi + 1][yi] * w.z;
      } else {
        return data[xi][yi] * w.x + data[xi + 1][yi] * w.y + data[xi][yi + 1] * w.z;
      }
    }
    getCacheConvexTrianglePillarKey(xi, yi, getUpperTriangle) {
      return `${xi}_${yi}_${getUpperTriangle ? 1 : 0}`;
    }
    getCachedConvexTrianglePillar(xi, yi, getUpperTriangle) {
      return this._cachedPillars[this.getCacheConvexTrianglePillarKey(xi, yi, getUpperTriangle)];
    }
    setCachedConvexTrianglePillar(xi, yi, getUpperTriangle, convex, offset) {
      this._cachedPillars[this.getCacheConvexTrianglePillarKey(xi, yi, getUpperTriangle)] = {
        convex,
        offset
      };
    }
    clearCachedConvexTrianglePillar(xi, yi, getUpperTriangle) {
      delete this._cachedPillars[this.getCacheConvexTrianglePillarKey(xi, yi, getUpperTriangle)];
    }
    /**
     * Get a triangle from the heightfield
     */
    getTriangle(xi, yi, upper, a2, b2, c2) {
      const data = this.data;
      const elementSize = this.elementSize;
      if (upper) {
        a2.set((xi + 1) * elementSize, (yi + 1) * elementSize, data[xi + 1][yi + 1]);
        b2.set(xi * elementSize, (yi + 1) * elementSize, data[xi][yi + 1]);
        c2.set((xi + 1) * elementSize, yi * elementSize, data[xi + 1][yi]);
      } else {
        a2.set(xi * elementSize, yi * elementSize, data[xi][yi]);
        b2.set((xi + 1) * elementSize, yi * elementSize, data[xi + 1][yi]);
        c2.set(xi * elementSize, (yi + 1) * elementSize, data[xi][yi + 1]);
      }
    }
    /**
     * Get a triangle in the terrain in the form of a triangular convex shape.
     */
    getConvexTrianglePillar(xi, yi, getUpperTriangle) {
      let result = this.pillarConvex;
      let offsetResult = this.pillarOffset;
      if (this.cacheEnabled) {
        const data2 = this.getCachedConvexTrianglePillar(xi, yi, getUpperTriangle);
        if (data2) {
          this.pillarConvex = data2.convex;
          this.pillarOffset = data2.offset;
          return;
        }
        result = new ConvexPolyhedron();
        offsetResult = new Vec3();
        this.pillarConvex = result;
        this.pillarOffset = offsetResult;
      }
      const data = this.data;
      const elementSize = this.elementSize;
      const faces = result.faces;
      result.vertices.length = 6;
      for (let i = 0; i < 6; i++) {
        if (!result.vertices[i]) {
          result.vertices[i] = new Vec3();
        }
      }
      faces.length = 5;
      for (let i = 0; i < 5; i++) {
        if (!faces[i]) {
          faces[i] = [];
        }
      }
      const verts = result.vertices;
      const h = (Math.min(data[xi][yi], data[xi + 1][yi], data[xi][yi + 1], data[xi + 1][yi + 1]) - this.minValue) / 2 + this.minValue;
      if (!getUpperTriangle) {
        offsetResult.set(
          (xi + 0.25) * elementSize,
          // sort of center of a triangle
          (yi + 0.25) * elementSize,
          h
          // vertical center
        );
        verts[0].set(-0.25 * elementSize, -0.25 * elementSize, data[xi][yi] - h);
        verts[1].set(0.75 * elementSize, -0.25 * elementSize, data[xi + 1][yi] - h);
        verts[2].set(-0.25 * elementSize, 0.75 * elementSize, data[xi][yi + 1] - h);
        verts[3].set(-0.25 * elementSize, -0.25 * elementSize, -Math.abs(h) - 1);
        verts[4].set(0.75 * elementSize, -0.25 * elementSize, -Math.abs(h) - 1);
        verts[5].set(-0.25 * elementSize, 0.75 * elementSize, -Math.abs(h) - 1);
        faces[0][0] = 0;
        faces[0][1] = 1;
        faces[0][2] = 2;
        faces[1][0] = 5;
        faces[1][1] = 4;
        faces[1][2] = 3;
        faces[2][0] = 0;
        faces[2][1] = 2;
        faces[2][2] = 5;
        faces[2][3] = 3;
        faces[3][0] = 1;
        faces[3][1] = 0;
        faces[3][2] = 3;
        faces[3][3] = 4;
        faces[4][0] = 4;
        faces[4][1] = 5;
        faces[4][2] = 2;
        faces[4][3] = 1;
      } else {
        offsetResult.set(
          (xi + 0.75) * elementSize,
          // sort of center of a triangle
          (yi + 0.75) * elementSize,
          h
          // vertical center
        );
        verts[0].set(0.25 * elementSize, 0.25 * elementSize, data[xi + 1][yi + 1] - h);
        verts[1].set(-0.75 * elementSize, 0.25 * elementSize, data[xi][yi + 1] - h);
        verts[2].set(0.25 * elementSize, -0.75 * elementSize, data[xi + 1][yi] - h);
        verts[3].set(0.25 * elementSize, 0.25 * elementSize, -Math.abs(h) - 1);
        verts[4].set(-0.75 * elementSize, 0.25 * elementSize, -Math.abs(h) - 1);
        verts[5].set(0.25 * elementSize, -0.75 * elementSize, -Math.abs(h) - 1);
        faces[0][0] = 0;
        faces[0][1] = 1;
        faces[0][2] = 2;
        faces[1][0] = 5;
        faces[1][1] = 4;
        faces[1][2] = 3;
        faces[2][0] = 2;
        faces[2][1] = 5;
        faces[2][2] = 3;
        faces[2][3] = 0;
        faces[3][0] = 3;
        faces[3][1] = 4;
        faces[3][2] = 1;
        faces[3][3] = 0;
        faces[4][0] = 1;
        faces[4][1] = 4;
        faces[4][2] = 5;
        faces[4][3] = 2;
      }
      result.computeNormals();
      result.computeEdges();
      result.updateBoundingSphereRadius();
      this.setCachedConvexTrianglePillar(xi, yi, getUpperTriangle, result, offsetResult);
    }
    calculateLocalInertia(mass, target) {
      if (target === void 0) {
        target = new Vec3();
      }
      target.set(0, 0, 0);
      return target;
    }
    volume() {
      return (
        // The terrain is infinite
        Number.MAX_VALUE
      );
    }
    calculateWorldAABB(pos, quat, min, max) {
      min.set(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      max.set(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
    }
    updateBoundingSphereRadius() {
      const data = this.data;
      const s = this.elementSize;
      this.boundingSphereRadius = new Vec3(data.length * s, data[0].length * s, Math.max(Math.abs(this.maxValue), Math.abs(this.minValue))).length();
    }
    /**
     * Sets the height values from an image. Currently only supported in browser.
     */
    setHeightsFromImage(image, scale) {
      const {
        x,
        z,
        y
      } = scale;
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);
      const imageData = context.getImageData(0, 0, image.width, image.height);
      const matrix = this.data;
      matrix.length = 0;
      this.elementSize = Math.abs(x) / imageData.width;
      for (let i = 0; i < imageData.height; i++) {
        const row = [];
        for (let j = 0; j < imageData.width; j++) {
          const a2 = imageData.data[(i * imageData.height + j) * 4];
          const b2 = imageData.data[(i * imageData.height + j) * 4 + 1];
          const c2 = imageData.data[(i * imageData.height + j) * 4 + 2];
          const height = (a2 + b2 + c2) / 4 / 255 * z;
          if (x < 0) {
            row.push(height);
          } else {
            row.unshift(height);
          }
        }
        if (y < 0) {
          matrix.unshift(row);
        } else {
          matrix.push(row);
        }
      }
      this.updateMaxValue();
      this.updateMinValue();
      this.update();
    }
  };
  var getHeightAt_idx = [];
  var getHeightAt_weights = new Vec3();
  var getHeightAt_a = new Vec3();
  var getHeightAt_b = new Vec3();
  var getHeightAt_c = new Vec3();
  var getNormalAt_a = new Vec3();
  var getNormalAt_b = new Vec3();
  var getNormalAt_c = new Vec3();
  var getNormalAt_e0 = new Vec3();
  var getNormalAt_e1 = new Vec3();
  function barycentricWeights(x, y, ax, ay, bx, by, cx, cy, result) {
    result.x = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / ((by - cy) * (ax - cx) + (cx - bx) * (ay - cy));
    result.y = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / ((by - cy) * (ax - cx) + (cx - bx) * (ay - cy));
    result.z = 1 - result.x - result.y;
  }
  var OctreeNode = class _OctreeNode {
    /** The root node */
    /** Boundary of this node */
    /** Contained data at the current node level */
    /** Children to this node */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      this.root = options.root || null;
      this.aabb = options.aabb ? options.aabb.clone() : new AABB();
      this.data = [];
      this.children = [];
    }
    /**
     * reset
     */
    reset() {
      this.children.length = this.data.length = 0;
    }
    /**
     * Insert data into this node
     * @return True if successful, otherwise false
     */
    insert(aabb, elementData, level) {
      if (level === void 0) {
        level = 0;
      }
      const nodeData = this.data;
      if (!this.aabb.contains(aabb)) {
        return false;
      }
      const children = this.children;
      const maxDepth = this.maxDepth || this.root.maxDepth;
      if (level < maxDepth) {
        let subdivided = false;
        if (!children.length) {
          this.subdivide();
          subdivided = true;
        }
        for (let i = 0; i !== 8; i++) {
          if (children[i].insert(aabb, elementData, level + 1)) {
            return true;
          }
        }
        if (subdivided) {
          children.length = 0;
        }
      }
      nodeData.push(elementData);
      return true;
    }
    /**
     * Create 8 equally sized children nodes and put them in the `children` array.
     */
    subdivide() {
      const aabb = this.aabb;
      const l = aabb.lowerBound;
      const u = aabb.upperBound;
      const children = this.children;
      children.push(new _OctreeNode({
        aabb: new AABB({
          lowerBound: new Vec3(0, 0, 0)
        })
      }), new _OctreeNode({
        aabb: new AABB({
          lowerBound: new Vec3(1, 0, 0)
        })
      }), new _OctreeNode({
        aabb: new AABB({
          lowerBound: new Vec3(1, 1, 0)
        })
      }), new _OctreeNode({
        aabb: new AABB({
          lowerBound: new Vec3(1, 1, 1)
        })
      }), new _OctreeNode({
        aabb: new AABB({
          lowerBound: new Vec3(0, 1, 1)
        })
      }), new _OctreeNode({
        aabb: new AABB({
          lowerBound: new Vec3(0, 0, 1)
        })
      }), new _OctreeNode({
        aabb: new AABB({
          lowerBound: new Vec3(1, 0, 1)
        })
      }), new _OctreeNode({
        aabb: new AABB({
          lowerBound: new Vec3(0, 1, 0)
        })
      }));
      u.vsub(l, halfDiagonal);
      halfDiagonal.scale(0.5, halfDiagonal);
      const root = this.root || this;
      for (let i = 0; i !== 8; i++) {
        const child = children[i];
        child.root = root;
        const lowerBound = child.aabb.lowerBound;
        lowerBound.x *= halfDiagonal.x;
        lowerBound.y *= halfDiagonal.y;
        lowerBound.z *= halfDiagonal.z;
        lowerBound.vadd(l, lowerBound);
        lowerBound.vadd(halfDiagonal, child.aabb.upperBound);
      }
    }
    /**
     * Get all data, potentially within an AABB
     * @return The "result" object
     */
    aabbQuery(aabb, result) {
      this.data;
      this.children;
      const queue2 = [this];
      while (queue2.length) {
        const node = queue2.pop();
        if (node.aabb.overlaps(aabb)) {
          Array.prototype.push.apply(result, node.data);
        }
        Array.prototype.push.apply(queue2, node.children);
      }
      return result;
    }
    /**
     * Get all data, potentially intersected by a ray.
     * @return The "result" object
     */
    rayQuery(ray, treeTransform, result) {
      ray.getAABB(tmpAABB);
      tmpAABB.toLocalFrame(treeTransform, tmpAABB);
      this.aabbQuery(tmpAABB, result);
      return result;
    }
    /**
     * removeEmptyNodes
     */
    removeEmptyNodes() {
      for (let i = this.children.length - 1; i >= 0; i--) {
        this.children[i].removeEmptyNodes();
        if (!this.children[i].children.length && !this.children[i].data.length) {
          this.children.splice(i, 1);
        }
      }
    }
  };
  var Octree = class extends OctreeNode {
    /**
     * Maximum subdivision depth
     * @default 8
     */
    /**
     * @param aabb The total AABB of the tree
     */
    constructor(aabb, options) {
      if (options === void 0) {
        options = {};
      }
      super({
        root: null,
        aabb
      });
      this.maxDepth = typeof options.maxDepth !== "undefined" ? options.maxDepth : 8;
    }
  };
  var halfDiagonal = new Vec3();
  var tmpAABB = new AABB();
  var Trimesh = class _Trimesh extends Shape {
    /**
     * vertices
     */
    /**
     * Array of integers, indicating which vertices each triangle consists of. The length of this array is thus 3 times the number of triangles.
     */
    /**
     * The normals data.
     */
    /**
     * The local AABB of the mesh.
     */
    /**
     * References to vertex pairs, making up all unique edges in the trimesh.
     */
    /**
     * Local scaling of the mesh. Use .setScale() to set it.
     */
    /**
     * The indexed triangles. Use .updateTree() to update it.
     */
    constructor(vertices, indices) {
      super({
        type: Shape.types.TRIMESH
      });
      this.vertices = new Float32Array(vertices);
      this.indices = new Int16Array(indices);
      this.normals = new Float32Array(indices.length);
      this.aabb = new AABB();
      this.edges = null;
      this.scale = new Vec3(1, 1, 1);
      this.tree = new Octree();
      this.updateEdges();
      this.updateNormals();
      this.updateAABB();
      this.updateBoundingSphereRadius();
      this.updateTree();
    }
    /**
     * updateTree
     */
    updateTree() {
      const tree = this.tree;
      tree.reset();
      tree.aabb.copy(this.aabb);
      const scale = this.scale;
      tree.aabb.lowerBound.x *= 1 / scale.x;
      tree.aabb.lowerBound.y *= 1 / scale.y;
      tree.aabb.lowerBound.z *= 1 / scale.z;
      tree.aabb.upperBound.x *= 1 / scale.x;
      tree.aabb.upperBound.y *= 1 / scale.y;
      tree.aabb.upperBound.z *= 1 / scale.z;
      const triangleAABB = new AABB();
      const a2 = new Vec3();
      const b2 = new Vec3();
      const c2 = new Vec3();
      const points = [a2, b2, c2];
      for (let i = 0; i < this.indices.length / 3; i++) {
        const i3 = i * 3;
        this._getUnscaledVertex(this.indices[i3], a2);
        this._getUnscaledVertex(this.indices[i3 + 1], b2);
        this._getUnscaledVertex(this.indices[i3 + 2], c2);
        triangleAABB.setFromPoints(points);
        tree.insert(triangleAABB, i);
      }
      tree.removeEmptyNodes();
    }
    /**
     * Get triangles in a local AABB from the trimesh.
     * @param result An array of integers, referencing the queried triangles.
     */
    getTrianglesInAABB(aabb, result) {
      unscaledAABB.copy(aabb);
      const scale = this.scale;
      const isx = scale.x;
      const isy = scale.y;
      const isz = scale.z;
      const l = unscaledAABB.lowerBound;
      const u = unscaledAABB.upperBound;
      l.x /= isx;
      l.y /= isy;
      l.z /= isz;
      u.x /= isx;
      u.y /= isy;
      u.z /= isz;
      return this.tree.aabbQuery(unscaledAABB, result);
    }
    /**
     * setScale
     */
    setScale(scale) {
      const wasUniform = this.scale.x === this.scale.y && this.scale.y === this.scale.z;
      const isUniform = scale.x === scale.y && scale.y === scale.z;
      if (!(wasUniform && isUniform)) {
        this.updateNormals();
      }
      this.scale.copy(scale);
      this.updateAABB();
      this.updateBoundingSphereRadius();
    }
    /**
     * Compute the normals of the faces. Will save in the `.normals` array.
     */
    updateNormals() {
      const n = computeNormals_n;
      const normals = this.normals;
      for (let i = 0; i < this.indices.length / 3; i++) {
        const i3 = i * 3;
        const a2 = this.indices[i3];
        const b2 = this.indices[i3 + 1];
        const c2 = this.indices[i3 + 2];
        this.getVertex(a2, va);
        this.getVertex(b2, vb);
        this.getVertex(c2, vc);
        _Trimesh.computeNormal(vb, va, vc, n);
        normals[i3] = n.x;
        normals[i3 + 1] = n.y;
        normals[i3 + 2] = n.z;
      }
    }
    /**
     * Update the `.edges` property
     */
    updateEdges() {
      const edges = {};
      const add = (a2, b2) => {
        const key = a2 < b2 ? `${a2}_${b2}` : `${b2}_${a2}`;
        edges[key] = true;
      };
      for (let i = 0; i < this.indices.length / 3; i++) {
        const i3 = i * 3;
        const a2 = this.indices[i3];
        const b2 = this.indices[i3 + 1];
        const c2 = this.indices[i3 + 2];
        add(a2, b2);
        add(b2, c2);
        add(c2, a2);
      }
      const keys = Object.keys(edges);
      this.edges = new Int16Array(keys.length * 2);
      for (let i = 0; i < keys.length; i++) {
        const indices = keys[i].split("_");
        this.edges[2 * i] = parseInt(indices[0], 10);
        this.edges[2 * i + 1] = parseInt(indices[1], 10);
      }
    }
    /**
     * Get an edge vertex
     * @param firstOrSecond 0 or 1, depending on which one of the vertices you need.
     * @param vertexStore Where to store the result
     */
    getEdgeVertex(edgeIndex, firstOrSecond, vertexStore) {
      const vertexIndex = this.edges[edgeIndex * 2 + (firstOrSecond ? 1 : 0)];
      this.getVertex(vertexIndex, vertexStore);
    }
    /**
     * Get a vector along an edge.
     */
    getEdgeVector(edgeIndex, vectorStore) {
      const va2 = getEdgeVector_va;
      const vb2 = getEdgeVector_vb;
      this.getEdgeVertex(edgeIndex, 0, va2);
      this.getEdgeVertex(edgeIndex, 1, vb2);
      vb2.vsub(va2, vectorStore);
    }
    /**
     * Get face normal given 3 vertices
     */
    static computeNormal(va2, vb2, vc2, target) {
      vb2.vsub(va2, ab);
      vc2.vsub(vb2, cb);
      cb.cross(ab, target);
      if (!target.isZero()) {
        target.normalize();
      }
    }
    /**
     * Get vertex i.
     * @return The "out" vector object
     */
    getVertex(i, out) {
      const scale = this.scale;
      this._getUnscaledVertex(i, out);
      out.x *= scale.x;
      out.y *= scale.y;
      out.z *= scale.z;
      return out;
    }
    /**
     * Get raw vertex i
     * @return The "out" vector object
     */
    _getUnscaledVertex(i, out) {
      const i3 = i * 3;
      const vertices = this.vertices;
      return out.set(vertices[i3], vertices[i3 + 1], vertices[i3 + 2]);
    }
    /**
     * Get a vertex from the trimesh,transformed by the given position and quaternion.
     * @return The "out" vector object
     */
    getWorldVertex(i, pos, quat, out) {
      this.getVertex(i, out);
      Transform.pointToWorldFrame(pos, quat, out, out);
      return out;
    }
    /**
     * Get the three vertices for triangle i.
     */
    getTriangleVertices(i, a2, b2, c2) {
      const i3 = i * 3;
      this.getVertex(this.indices[i3], a2);
      this.getVertex(this.indices[i3 + 1], b2);
      this.getVertex(this.indices[i3 + 2], c2);
    }
    /**
     * Compute the normal of triangle i.
     * @return The "target" vector object
     */
    getNormal(i, target) {
      const i3 = i * 3;
      return target.set(this.normals[i3], this.normals[i3 + 1], this.normals[i3 + 2]);
    }
    /**
     * @return The "target" vector object
     */
    calculateLocalInertia(mass, target) {
      this.computeLocalAABB(cli_aabb);
      const x = cli_aabb.upperBound.x - cli_aabb.lowerBound.x;
      const y = cli_aabb.upperBound.y - cli_aabb.lowerBound.y;
      const z = cli_aabb.upperBound.z - cli_aabb.lowerBound.z;
      return target.set(1 / 12 * mass * (2 * y * 2 * y + 2 * z * 2 * z), 1 / 12 * mass * (2 * x * 2 * x + 2 * z * 2 * z), 1 / 12 * mass * (2 * y * 2 * y + 2 * x * 2 * x));
    }
    /**
     * Compute the local AABB for the trimesh
     */
    computeLocalAABB(aabb) {
      const l = aabb.lowerBound;
      const u = aabb.upperBound;
      const n = this.vertices.length;
      this.vertices;
      const v = computeLocalAABB_worldVert;
      this.getVertex(0, v);
      l.copy(v);
      u.copy(v);
      for (let i = 0; i !== n; i++) {
        this.getVertex(i, v);
        if (v.x < l.x) {
          l.x = v.x;
        } else if (v.x > u.x) {
          u.x = v.x;
        }
        if (v.y < l.y) {
          l.y = v.y;
        } else if (v.y > u.y) {
          u.y = v.y;
        }
        if (v.z < l.z) {
          l.z = v.z;
        } else if (v.z > u.z) {
          u.z = v.z;
        }
      }
    }
    /**
     * Update the `.aabb` property
     */
    updateAABB() {
      this.computeLocalAABB(this.aabb);
    }
    /**
     * Will update the `.boundingSphereRadius` property
     */
    updateBoundingSphereRadius() {
      let max2 = 0;
      const vertices = this.vertices;
      const v = new Vec3();
      for (let i = 0, N = vertices.length / 3; i !== N; i++) {
        this.getVertex(i, v);
        const norm2 = v.lengthSquared();
        if (norm2 > max2) {
          max2 = norm2;
        }
      }
      this.boundingSphereRadius = Math.sqrt(max2);
    }
    /**
     * calculateWorldAABB
     */
    calculateWorldAABB(pos, quat, min, max) {
      const frame = calculateWorldAABB_frame;
      const result = calculateWorldAABB_aabb;
      frame.position = pos;
      frame.quaternion = quat;
      this.aabb.toWorldFrame(frame, result);
      min.copy(result.lowerBound);
      max.copy(result.upperBound);
    }
    /**
     * Get approximate volume
     */
    volume() {
      return 4 * Math.PI * this.boundingSphereRadius / 3;
    }
    /**
     * Create a Trimesh instance, shaped as a torus.
     */
    static createTorus(radius, tube, radialSegments, tubularSegments, arc) {
      if (radius === void 0) {
        radius = 1;
      }
      if (tube === void 0) {
        tube = 0.5;
      }
      if (radialSegments === void 0) {
        radialSegments = 8;
      }
      if (tubularSegments === void 0) {
        tubularSegments = 6;
      }
      if (arc === void 0) {
        arc = Math.PI * 2;
      }
      const vertices = [];
      const indices = [];
      for (let j = 0; j <= radialSegments; j++) {
        for (let i = 0; i <= tubularSegments; i++) {
          const u = i / tubularSegments * arc;
          const v = j / radialSegments * Math.PI * 2;
          const x = (radius + tube * Math.cos(v)) * Math.cos(u);
          const y = (radius + tube * Math.cos(v)) * Math.sin(u);
          const z = tube * Math.sin(v);
          vertices.push(x, y, z);
        }
      }
      for (let j = 1; j <= radialSegments; j++) {
        for (let i = 1; i <= tubularSegments; i++) {
          const a2 = (tubularSegments + 1) * j + i - 1;
          const b2 = (tubularSegments + 1) * (j - 1) + i - 1;
          const c2 = (tubularSegments + 1) * (j - 1) + i;
          const d = (tubularSegments + 1) * j + i;
          indices.push(a2, b2, d);
          indices.push(b2, c2, d);
        }
      }
      return new _Trimesh(vertices, indices);
    }
  };
  var computeNormals_n = new Vec3();
  var unscaledAABB = new AABB();
  var getEdgeVector_va = new Vec3();
  var getEdgeVector_vb = new Vec3();
  var cb = new Vec3();
  var ab = new Vec3();
  var va = new Vec3();
  var vb = new Vec3();
  var vc = new Vec3();
  var cli_aabb = new AABB();
  var computeLocalAABB_worldVert = new Vec3();
  var calculateWorldAABB_frame = new Transform();
  var calculateWorldAABB_aabb = new AABB();
  var Solver = class {
    /**
     * All equations to be solved
     */
    /**
     * @todo remove useless constructor
     */
    constructor() {
      this.equations = [];
    }
    /**
     * Should be implemented in subclasses!
     * @todo use abstract
     * @return number of iterations performed
     */
    solve(dt, world) {
      return (
        // Should return the number of iterations done!
        0
      );
    }
    /**
     * Add an equation
     */
    addEquation(eq) {
      if (eq.enabled && !eq.bi.isTrigger && !eq.bj.isTrigger) {
        this.equations.push(eq);
      }
    }
    /**
     * Remove an equation
     */
    removeEquation(eq) {
      const eqs = this.equations;
      const i = eqs.indexOf(eq);
      if (i !== -1) {
        eqs.splice(i, 1);
      }
    }
    /**
     * Add all equations
     */
    removeAllEquations() {
      this.equations.length = 0;
    }
  };
  var GSSolver = class extends Solver {
    /**
     * The number of solver iterations determines quality of the constraints in the world.
     * The more iterations, the more correct simulation. More iterations need more computations though. If you have a large gravity force in your world, you will need more iterations.
     */
    /**
     * When tolerance is reached, the system is assumed to be converged.
     */
    /**
     * @todo remove useless constructor
     */
    constructor() {
      super();
      this.iterations = 10;
      this.tolerance = 1e-7;
    }
    /**
     * Solve
     * @return number of iterations performed
     */
    solve(dt, world) {
      let iter = 0;
      const maxIter = this.iterations;
      const tolSquared = this.tolerance * this.tolerance;
      const equations = this.equations;
      const Neq = equations.length;
      const bodies = world.bodies;
      const Nbodies = bodies.length;
      const h = dt;
      let B;
      let invC;
      let deltalambda;
      let deltalambdaTot;
      let GWlambda;
      let lambdaj;
      if (Neq !== 0) {
        for (let i = 0; i !== Nbodies; i++) {
          bodies[i].updateSolveMassProperties();
        }
      }
      const invCs = GSSolver_solve_invCs;
      const Bs = GSSolver_solve_Bs;
      const lambda = GSSolver_solve_lambda;
      invCs.length = Neq;
      Bs.length = Neq;
      lambda.length = Neq;
      for (let i = 0; i !== Neq; i++) {
        const c2 = equations[i];
        lambda[i] = 0;
        Bs[i] = c2.computeB(h);
        invCs[i] = 1 / c2.computeC();
      }
      if (Neq !== 0) {
        for (let i = 0; i !== Nbodies; i++) {
          const b2 = bodies[i];
          const vlambda = b2.vlambda;
          const wlambda = b2.wlambda;
          vlambda.set(0, 0, 0);
          wlambda.set(0, 0, 0);
        }
        for (iter = 0; iter !== maxIter; iter++) {
          deltalambdaTot = 0;
          for (let j = 0; j !== Neq; j++) {
            const c2 = equations[j];
            B = Bs[j];
            invC = invCs[j];
            lambdaj = lambda[j];
            GWlambda = c2.computeGWlambda();
            deltalambda = invC * (B - GWlambda - c2.eps * lambdaj);
            if (lambdaj + deltalambda < c2.minForce) {
              deltalambda = c2.minForce - lambdaj;
            } else if (lambdaj + deltalambda > c2.maxForce) {
              deltalambda = c2.maxForce - lambdaj;
            }
            lambda[j] += deltalambda;
            deltalambdaTot += deltalambda > 0 ? deltalambda : -deltalambda;
            c2.addToWlambda(deltalambda);
          }
          if (deltalambdaTot * deltalambdaTot < tolSquared) {
            break;
          }
        }
        for (let i = 0; i !== Nbodies; i++) {
          const b2 = bodies[i];
          const v = b2.velocity;
          const w = b2.angularVelocity;
          b2.vlambda.vmul(b2.linearFactor, b2.vlambda);
          v.vadd(b2.vlambda, v);
          b2.wlambda.vmul(b2.angularFactor, b2.wlambda);
          w.vadd(b2.wlambda, w);
        }
        let l = equations.length;
        const invDt = 1 / h;
        while (l--) {
          equations[l].multiplier = lambda[l] * invDt;
        }
      }
      return iter;
    }
  };
  var GSSolver_solve_lambda = [];
  var GSSolver_solve_invCs = [];
  var GSSolver_solve_Bs = [];
  var SplitSolver = class extends Solver {
    /**
     * The number of solver iterations determines quality of the constraints in the world. The more iterations, the more correct simulation. More iterations need more computations though. If you have a large gravity force in your world, you will need more iterations.
     */
    /**
     * When tolerance is reached, the system is assumed to be converged.
     */
    /** subsolver */
    constructor(subsolver) {
      super();
      this.iterations = 10;
      this.tolerance = 1e-7;
      this.subsolver = subsolver;
      this.nodes = [];
      this.nodePool = [];
      while (this.nodePool.length < 128) {
        this.nodePool.push(this.createNode());
      }
    }
    /**
     * createNode
     */
    createNode() {
      return {
        body: null,
        children: [],
        eqs: [],
        visited: false
      };
    }
    /**
     * Solve the subsystems
     * @return number of iterations performed
     */
    solve(dt, world) {
      const nodes = SplitSolver_solve_nodes;
      const nodePool = this.nodePool;
      const bodies = world.bodies;
      const equations = this.equations;
      const Neq = equations.length;
      const Nbodies = bodies.length;
      const subsolver = this.subsolver;
      while (nodePool.length < Nbodies) {
        nodePool.push(this.createNode());
      }
      nodes.length = Nbodies;
      for (let i = 0; i < Nbodies; i++) {
        nodes[i] = nodePool[i];
      }
      for (let i = 0; i !== Nbodies; i++) {
        const node = nodes[i];
        node.body = bodies[i];
        node.children.length = 0;
        node.eqs.length = 0;
        node.visited = false;
      }
      for (let k = 0; k !== Neq; k++) {
        const eq = equations[k];
        const i = bodies.indexOf(eq.bi);
        const j = bodies.indexOf(eq.bj);
        const ni = nodes[i];
        const nj = nodes[j];
        ni.children.push(nj);
        ni.eqs.push(eq);
        nj.children.push(ni);
        nj.eqs.push(eq);
      }
      let child;
      let n = 0;
      let eqs = SplitSolver_solve_eqs;
      subsolver.tolerance = this.tolerance;
      subsolver.iterations = this.iterations;
      const dummyWorld = SplitSolver_solve_dummyWorld;
      while (child = getUnvisitedNode(nodes)) {
        eqs.length = 0;
        dummyWorld.bodies.length = 0;
        bfs(child, visitFunc, dummyWorld.bodies, eqs);
        const Neqs = eqs.length;
        eqs = eqs.sort(sortById);
        for (let i = 0; i !== Neqs; i++) {
          subsolver.addEquation(eqs[i]);
        }
        subsolver.solve(dt, dummyWorld);
        subsolver.removeAllEquations();
        n++;
      }
      return n;
    }
  };
  var SplitSolver_solve_nodes = [];
  var SplitSolver_solve_eqs = [];
  var SplitSolver_solve_dummyWorld = {
    bodies: []
  };
  var STATIC = Body.STATIC;
  function getUnvisitedNode(nodes) {
    const Nnodes = nodes.length;
    for (let i = 0; i !== Nnodes; i++) {
      const node = nodes[i];
      if (!node.visited && !(node.body.type & STATIC)) {
        return node;
      }
    }
    return false;
  }
  var queue = [];
  function bfs(root, visitFunc2, bds, eqs) {
    queue.push(root);
    root.visited = true;
    visitFunc2(root, bds, eqs);
    while (queue.length) {
      const node = queue.pop();
      let child;
      while (child = getUnvisitedNode(node.children)) {
        child.visited = true;
        visitFunc2(child, bds, eqs);
        queue.push(child);
      }
    }
  }
  function visitFunc(node, bds, eqs) {
    bds.push(node.body);
    const Neqs = node.eqs.length;
    for (let i = 0; i !== Neqs; i++) {
      const eq = node.eqs[i];
      if (!eqs.includes(eq)) {
        eqs.push(eq);
      }
    }
  }
  function sortById(a2, b2) {
    return b2.id - a2.id;
  }
  var Pool = class {
    constructor() {
      this.objects = [];
      this.type = Object;
    }
    /**
     * Release an object after use
     */
    release() {
      const Nargs = arguments.length;
      for (let i = 0; i !== Nargs; i++) {
        this.objects.push(i < 0 || arguments.length <= i ? void 0 : arguments[i]);
      }
      return this;
    }
    /**
     * Get an object
     */
    get() {
      if (this.objects.length === 0) {
        return this.constructObject();
      } else {
        return this.objects.pop();
      }
    }
    /**
     * Construct an object. Should be implemented in each subclass.
     */
    constructObject() {
      throw new Error("constructObject() not implemented in this Pool subclass yet!");
    }
    /**
     * @return Self, for chaining
     */
    resize(size) {
      const objects = this.objects;
      while (objects.length > size) {
        objects.pop();
      }
      while (objects.length < size) {
        objects.push(this.constructObject());
      }
      return this;
    }
  };
  var Vec3Pool = class extends Pool {
    constructor() {
      super(...arguments);
      this.type = Vec3;
    }
    /**
     * Construct a vector
     */
    constructObject() {
      return new Vec3();
    }
  };
  var COLLISION_TYPES = {
    sphereSphere: Shape.types.SPHERE,
    spherePlane: Shape.types.SPHERE | Shape.types.PLANE,
    boxBox: Shape.types.BOX | Shape.types.BOX,
    sphereBox: Shape.types.SPHERE | Shape.types.BOX,
    planeBox: Shape.types.PLANE | Shape.types.BOX,
    convexConvex: Shape.types.CONVEXPOLYHEDRON,
    sphereConvex: Shape.types.SPHERE | Shape.types.CONVEXPOLYHEDRON,
    planeConvex: Shape.types.PLANE | Shape.types.CONVEXPOLYHEDRON,
    boxConvex: Shape.types.BOX | Shape.types.CONVEXPOLYHEDRON,
    sphereHeightfield: Shape.types.SPHERE | Shape.types.HEIGHTFIELD,
    boxHeightfield: Shape.types.BOX | Shape.types.HEIGHTFIELD,
    convexHeightfield: Shape.types.CONVEXPOLYHEDRON | Shape.types.HEIGHTFIELD,
    sphereParticle: Shape.types.PARTICLE | Shape.types.SPHERE,
    planeParticle: Shape.types.PLANE | Shape.types.PARTICLE,
    boxParticle: Shape.types.BOX | Shape.types.PARTICLE,
    convexParticle: Shape.types.PARTICLE | Shape.types.CONVEXPOLYHEDRON,
    cylinderCylinder: Shape.types.CYLINDER,
    sphereCylinder: Shape.types.SPHERE | Shape.types.CYLINDER,
    planeCylinder: Shape.types.PLANE | Shape.types.CYLINDER,
    boxCylinder: Shape.types.BOX | Shape.types.CYLINDER,
    convexCylinder: Shape.types.CONVEXPOLYHEDRON | Shape.types.CYLINDER,
    heightfieldCylinder: Shape.types.HEIGHTFIELD | Shape.types.CYLINDER,
    particleCylinder: Shape.types.PARTICLE | Shape.types.CYLINDER,
    sphereTrimesh: Shape.types.SPHERE | Shape.types.TRIMESH,
    planeTrimesh: Shape.types.PLANE | Shape.types.TRIMESH
  };
  var Narrowphase = class {
    /**
     * Internal storage of pooled contact points.
     */
    /**
     * Pooled vectors.
     */
    get [COLLISION_TYPES.sphereSphere]() {
      return this.sphereSphere;
    }
    get [COLLISION_TYPES.spherePlane]() {
      return this.spherePlane;
    }
    get [COLLISION_TYPES.boxBox]() {
      return this.boxBox;
    }
    get [COLLISION_TYPES.sphereBox]() {
      return this.sphereBox;
    }
    get [COLLISION_TYPES.planeBox]() {
      return this.planeBox;
    }
    get [COLLISION_TYPES.convexConvex]() {
      return this.convexConvex;
    }
    get [COLLISION_TYPES.sphereConvex]() {
      return this.sphereConvex;
    }
    get [COLLISION_TYPES.planeConvex]() {
      return this.planeConvex;
    }
    get [COLLISION_TYPES.boxConvex]() {
      return this.boxConvex;
    }
    get [COLLISION_TYPES.sphereHeightfield]() {
      return this.sphereHeightfield;
    }
    get [COLLISION_TYPES.boxHeightfield]() {
      return this.boxHeightfield;
    }
    get [COLLISION_TYPES.convexHeightfield]() {
      return this.convexHeightfield;
    }
    get [COLLISION_TYPES.sphereParticle]() {
      return this.sphereParticle;
    }
    get [COLLISION_TYPES.planeParticle]() {
      return this.planeParticle;
    }
    get [COLLISION_TYPES.boxParticle]() {
      return this.boxParticle;
    }
    get [COLLISION_TYPES.convexParticle]() {
      return this.convexParticle;
    }
    get [COLLISION_TYPES.cylinderCylinder]() {
      return this.convexConvex;
    }
    get [COLLISION_TYPES.sphereCylinder]() {
      return this.sphereConvex;
    }
    get [COLLISION_TYPES.planeCylinder]() {
      return this.planeConvex;
    }
    get [COLLISION_TYPES.boxCylinder]() {
      return this.boxConvex;
    }
    get [COLLISION_TYPES.convexCylinder]() {
      return this.convexConvex;
    }
    get [COLLISION_TYPES.heightfieldCylinder]() {
      return this.heightfieldCylinder;
    }
    get [COLLISION_TYPES.particleCylinder]() {
      return this.particleCylinder;
    }
    get [COLLISION_TYPES.sphereTrimesh]() {
      return this.sphereTrimesh;
    }
    get [COLLISION_TYPES.planeTrimesh]() {
      return this.planeTrimesh;
    }
    // get [COLLISION_TYPES.convexTrimesh]() {
    //   return this.convexTrimesh
    // }
    constructor(world) {
      this.contactPointPool = [];
      this.frictionEquationPool = [];
      this.result = [];
      this.frictionResult = [];
      this.v3pool = new Vec3Pool();
      this.world = world;
      this.currentContactMaterial = world.defaultContactMaterial;
      this.enableFrictionReduction = false;
    }
    /**
     * Make a contact object, by using the internal pool or creating a new one.
     */
    createContactEquation(bi, bj, si, sj, overrideShapeA, overrideShapeB) {
      let c2;
      if (this.contactPointPool.length) {
        c2 = this.contactPointPool.pop();
        c2.bi = bi;
        c2.bj = bj;
      } else {
        c2 = new ContactEquation(bi, bj);
      }
      c2.enabled = bi.collisionResponse && bj.collisionResponse && si.collisionResponse && sj.collisionResponse;
      const cm = this.currentContactMaterial;
      c2.restitution = cm.restitution;
      c2.setSpookParams(cm.contactEquationStiffness, cm.contactEquationRelaxation, this.world.dt);
      const matA = si.material || bi.material;
      const matB = sj.material || bj.material;
      if (matA && matB && matA.restitution >= 0 && matB.restitution >= 0) {
        c2.restitution = matA.restitution * matB.restitution;
      }
      c2.si = overrideShapeA || si;
      c2.sj = overrideShapeB || sj;
      return c2;
    }
    createFrictionEquationsFromContact(contactEquation, outArray) {
      const bodyA = contactEquation.bi;
      const bodyB = contactEquation.bj;
      const shapeA = contactEquation.si;
      const shapeB = contactEquation.sj;
      const world = this.world;
      const cm = this.currentContactMaterial;
      let friction = cm.friction;
      const matA = shapeA.material || bodyA.material;
      const matB = shapeB.material || bodyB.material;
      if (matA && matB && matA.friction >= 0 && matB.friction >= 0) {
        friction = matA.friction * matB.friction;
      }
      if (friction > 0) {
        const mug = friction * (world.frictionGravity || world.gravity).length();
        let reducedMass = bodyA.invMass + bodyB.invMass;
        if (reducedMass > 0) {
          reducedMass = 1 / reducedMass;
        }
        const pool = this.frictionEquationPool;
        const c1 = pool.length ? pool.pop() : new FrictionEquation(bodyA, bodyB, mug * reducedMass);
        const c2 = pool.length ? pool.pop() : new FrictionEquation(bodyA, bodyB, mug * reducedMass);
        c1.bi = c2.bi = bodyA;
        c1.bj = c2.bj = bodyB;
        c1.minForce = c2.minForce = -mug * reducedMass;
        c1.maxForce = c2.maxForce = mug * reducedMass;
        c1.ri.copy(contactEquation.ri);
        c1.rj.copy(contactEquation.rj);
        c2.ri.copy(contactEquation.ri);
        c2.rj.copy(contactEquation.rj);
        contactEquation.ni.tangents(c1.t, c2.t);
        c1.setSpookParams(cm.frictionEquationStiffness, cm.frictionEquationRelaxation, world.dt);
        c2.setSpookParams(cm.frictionEquationStiffness, cm.frictionEquationRelaxation, world.dt);
        c1.enabled = c2.enabled = contactEquation.enabled;
        outArray.push(c1, c2);
        return true;
      }
      return false;
    }
    /**
     * Take the average N latest contact point on the plane.
     */
    createFrictionFromAverage(numContacts) {
      let c2 = this.result[this.result.length - 1];
      if (!this.createFrictionEquationsFromContact(c2, this.frictionResult) || numContacts === 1) {
        return;
      }
      const f1 = this.frictionResult[this.frictionResult.length - 2];
      const f2 = this.frictionResult[this.frictionResult.length - 1];
      averageNormal.setZero();
      averageContactPointA.setZero();
      averageContactPointB.setZero();
      const bodyA = c2.bi;
      c2.bj;
      for (let i = 0; i !== numContacts; i++) {
        c2 = this.result[this.result.length - 1 - i];
        if (c2.bi !== bodyA) {
          averageNormal.vadd(c2.ni, averageNormal);
          averageContactPointA.vadd(c2.ri, averageContactPointA);
          averageContactPointB.vadd(c2.rj, averageContactPointB);
        } else {
          averageNormal.vsub(c2.ni, averageNormal);
          averageContactPointA.vadd(c2.rj, averageContactPointA);
          averageContactPointB.vadd(c2.ri, averageContactPointB);
        }
      }
      const invNumContacts = 1 / numContacts;
      averageContactPointA.scale(invNumContacts, f1.ri);
      averageContactPointB.scale(invNumContacts, f1.rj);
      f2.ri.copy(f1.ri);
      f2.rj.copy(f1.rj);
      averageNormal.normalize();
      averageNormal.tangents(f1.t, f2.t);
    }
    /**
     * Generate all contacts between a list of body pairs
     * @param p1 Array of body indices
     * @param p2 Array of body indices
     * @param result Array to store generated contacts
     * @param oldcontacts Optional. Array of reusable contact objects
     */
    getContacts(p1, p2, world, result, oldcontacts, frictionResult, frictionPool) {
      this.contactPointPool = oldcontacts;
      this.frictionEquationPool = frictionPool;
      this.result = result;
      this.frictionResult = frictionResult;
      const qi = tmpQuat1;
      const qj = tmpQuat2;
      const xi = tmpVec1;
      const xj = tmpVec2;
      for (let k = 0, N = p1.length; k !== N; k++) {
        const bi = p1[k];
        const bj = p2[k];
        let bodyContactMaterial = null;
        if (bi.material && bj.material) {
          bodyContactMaterial = world.getContactMaterial(bi.material, bj.material) || null;
        }
        const justTest = bi.type & Body.KINEMATIC && bj.type & Body.STATIC || bi.type & Body.STATIC && bj.type & Body.KINEMATIC || bi.type & Body.KINEMATIC && bj.type & Body.KINEMATIC;
        for (let i = 0; i < bi.shapes.length; i++) {
          bi.quaternion.mult(bi.shapeOrientations[i], qi);
          bi.quaternion.vmult(bi.shapeOffsets[i], xi);
          xi.vadd(bi.position, xi);
          const si = bi.shapes[i];
          for (let j = 0; j < bj.shapes.length; j++) {
            bj.quaternion.mult(bj.shapeOrientations[j], qj);
            bj.quaternion.vmult(bj.shapeOffsets[j], xj);
            xj.vadd(bj.position, xj);
            const sj = bj.shapes[j];
            if (!(si.collisionFilterMask & sj.collisionFilterGroup && sj.collisionFilterMask & si.collisionFilterGroup)) {
              continue;
            }
            if (xi.distanceTo(xj) > si.boundingSphereRadius + sj.boundingSphereRadius) {
              continue;
            }
            let shapeContactMaterial = null;
            if (si.material && sj.material) {
              shapeContactMaterial = world.getContactMaterial(si.material, sj.material) || null;
            }
            this.currentContactMaterial = shapeContactMaterial || bodyContactMaterial || world.defaultContactMaterial;
            const resolverIndex = si.type | sj.type;
            const resolver = this[resolverIndex];
            if (resolver) {
              let retval = false;
              if (si.type < sj.type) {
                retval = resolver.call(this, si, sj, xi, xj, qi, qj, bi, bj, si, sj, justTest);
              } else {
                retval = resolver.call(this, sj, si, xj, xi, qj, qi, bj, bi, si, sj, justTest);
              }
              if (retval && justTest) {
                world.shapeOverlapKeeper.set(si.id, sj.id);
                world.bodyOverlapKeeper.set(bi.id, bj.id);
              }
            }
          }
        }
      }
    }
    sphereSphere(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      if (justTest) {
        return xi.distanceSquared(xj) < (si.radius + sj.radius) ** 2;
      }
      const contactEq = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
      xj.vsub(xi, contactEq.ni);
      contactEq.ni.normalize();
      contactEq.ri.copy(contactEq.ni);
      contactEq.rj.copy(contactEq.ni);
      contactEq.ri.scale(si.radius, contactEq.ri);
      contactEq.rj.scale(-sj.radius, contactEq.rj);
      contactEq.ri.vadd(xi, contactEq.ri);
      contactEq.ri.vsub(bi.position, contactEq.ri);
      contactEq.rj.vadd(xj, contactEq.rj);
      contactEq.rj.vsub(bj.position, contactEq.rj);
      this.result.push(contactEq);
      this.createFrictionEquationsFromContact(contactEq, this.frictionResult);
    }
    spherePlane(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      const r = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
      r.ni.set(0, 0, 1);
      qj.vmult(r.ni, r.ni);
      r.ni.negate(r.ni);
      r.ni.normalize();
      r.ni.scale(si.radius, r.ri);
      xi.vsub(xj, point_on_plane_to_sphere);
      r.ni.scale(r.ni.dot(point_on_plane_to_sphere), plane_to_sphere_ortho);
      point_on_plane_to_sphere.vsub(plane_to_sphere_ortho, r.rj);
      if (-point_on_plane_to_sphere.dot(r.ni) <= si.radius) {
        if (justTest) {
          return true;
        }
        const ri = r.ri;
        const rj = r.rj;
        ri.vadd(xi, ri);
        ri.vsub(bi.position, ri);
        rj.vadd(xj, rj);
        rj.vsub(bj.position, rj);
        this.result.push(r);
        this.createFrictionEquationsFromContact(r, this.frictionResult);
      }
    }
    boxBox(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      si.convexPolyhedronRepresentation.material = si.material;
      sj.convexPolyhedronRepresentation.material = sj.material;
      si.convexPolyhedronRepresentation.collisionResponse = si.collisionResponse;
      sj.convexPolyhedronRepresentation.collisionResponse = sj.collisionResponse;
      return this.convexConvex(si.convexPolyhedronRepresentation, sj.convexPolyhedronRepresentation, xi, xj, qi, qj, bi, bj, si, sj, justTest);
    }
    sphereBox(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      const v3pool = this.v3pool;
      const sides = sphereBox_sides;
      xi.vsub(xj, box_to_sphere);
      sj.getSideNormals(sides, qj);
      const R = si.radius;
      let found = false;
      const side_ns = sphereBox_side_ns;
      const side_ns1 = sphereBox_side_ns1;
      const side_ns2 = sphereBox_side_ns2;
      let side_h = null;
      let side_penetrations = 0;
      let side_dot1 = 0;
      let side_dot2 = 0;
      let side_distance = null;
      for (let idx = 0, nsides = sides.length; idx !== nsides && found === false; idx++) {
        const ns = sphereBox_ns;
        ns.copy(sides[idx]);
        const h = ns.length();
        ns.normalize();
        const dot = box_to_sphere.dot(ns);
        if (dot < h + R && dot > 0) {
          const ns1 = sphereBox_ns1;
          const ns2 = sphereBox_ns2;
          ns1.copy(sides[(idx + 1) % 3]);
          ns2.copy(sides[(idx + 2) % 3]);
          const h1 = ns1.length();
          const h2 = ns2.length();
          ns1.normalize();
          ns2.normalize();
          const dot1 = box_to_sphere.dot(ns1);
          const dot2 = box_to_sphere.dot(ns2);
          if (dot1 < h1 && dot1 > -h1 && dot2 < h2 && dot2 > -h2) {
            const dist2 = Math.abs(dot - h - R);
            if (side_distance === null || dist2 < side_distance) {
              side_distance = dist2;
              side_dot1 = dot1;
              side_dot2 = dot2;
              side_h = h;
              side_ns.copy(ns);
              side_ns1.copy(ns1);
              side_ns2.copy(ns2);
              side_penetrations++;
              if (justTest) {
                return true;
              }
            }
          }
        }
      }
      if (side_penetrations) {
        found = true;
        const r2 = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
        side_ns.scale(-R, r2.ri);
        r2.ni.copy(side_ns);
        r2.ni.negate(r2.ni);
        side_ns.scale(side_h, side_ns);
        side_ns1.scale(side_dot1, side_ns1);
        side_ns.vadd(side_ns1, side_ns);
        side_ns2.scale(side_dot2, side_ns2);
        side_ns.vadd(side_ns2, r2.rj);
        r2.ri.vadd(xi, r2.ri);
        r2.ri.vsub(bi.position, r2.ri);
        r2.rj.vadd(xj, r2.rj);
        r2.rj.vsub(bj.position, r2.rj);
        this.result.push(r2);
        this.createFrictionEquationsFromContact(r2, this.frictionResult);
      }
      let rj = v3pool.get();
      const sphere_to_corner = sphereBox_sphere_to_corner;
      for (let j = 0; j !== 2 && !found; j++) {
        for (let k = 0; k !== 2 && !found; k++) {
          for (let l = 0; l !== 2 && !found; l++) {
            rj.set(0, 0, 0);
            if (j) {
              rj.vadd(sides[0], rj);
            } else {
              rj.vsub(sides[0], rj);
            }
            if (k) {
              rj.vadd(sides[1], rj);
            } else {
              rj.vsub(sides[1], rj);
            }
            if (l) {
              rj.vadd(sides[2], rj);
            } else {
              rj.vsub(sides[2], rj);
            }
            xj.vadd(rj, sphere_to_corner);
            sphere_to_corner.vsub(xi, sphere_to_corner);
            if (sphere_to_corner.lengthSquared() < R * R) {
              if (justTest) {
                return true;
              }
              found = true;
              const r2 = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
              r2.ri.copy(sphere_to_corner);
              r2.ri.normalize();
              r2.ni.copy(r2.ri);
              r2.ri.scale(R, r2.ri);
              r2.rj.copy(rj);
              r2.ri.vadd(xi, r2.ri);
              r2.ri.vsub(bi.position, r2.ri);
              r2.rj.vadd(xj, r2.rj);
              r2.rj.vsub(bj.position, r2.rj);
              this.result.push(r2);
              this.createFrictionEquationsFromContact(r2, this.frictionResult);
            }
          }
        }
      }
      v3pool.release(rj);
      rj = null;
      const edgeTangent = v3pool.get();
      const edgeCenter = v3pool.get();
      const r = v3pool.get();
      const orthogonal = v3pool.get();
      const dist = v3pool.get();
      const Nsides = sides.length;
      for (let j = 0; j !== Nsides && !found; j++) {
        for (let k = 0; k !== Nsides && !found; k++) {
          if (j % 3 !== k % 3) {
            sides[k].cross(sides[j], edgeTangent);
            edgeTangent.normalize();
            sides[j].vadd(sides[k], edgeCenter);
            r.copy(xi);
            r.vsub(edgeCenter, r);
            r.vsub(xj, r);
            const orthonorm = r.dot(edgeTangent);
            edgeTangent.scale(orthonorm, orthogonal);
            let l = 0;
            while (l === j % 3 || l === k % 3) {
              l++;
            }
            dist.copy(xi);
            dist.vsub(orthogonal, dist);
            dist.vsub(edgeCenter, dist);
            dist.vsub(xj, dist);
            const tdist = Math.abs(orthonorm);
            const ndist = dist.length();
            if (tdist < sides[l].length() && ndist < R) {
              if (justTest) {
                return true;
              }
              found = true;
              const res = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
              edgeCenter.vadd(orthogonal, res.rj);
              res.rj.copy(res.rj);
              dist.negate(res.ni);
              res.ni.normalize();
              res.ri.copy(res.rj);
              res.ri.vadd(xj, res.ri);
              res.ri.vsub(xi, res.ri);
              res.ri.normalize();
              res.ri.scale(R, res.ri);
              res.ri.vadd(xi, res.ri);
              res.ri.vsub(bi.position, res.ri);
              res.rj.vadd(xj, res.rj);
              res.rj.vsub(bj.position, res.rj);
              this.result.push(res);
              this.createFrictionEquationsFromContact(res, this.frictionResult);
            }
          }
        }
      }
      v3pool.release(edgeTangent, edgeCenter, r, orthogonal, dist);
    }
    planeBox(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      sj.convexPolyhedronRepresentation.material = sj.material;
      sj.convexPolyhedronRepresentation.collisionResponse = sj.collisionResponse;
      sj.convexPolyhedronRepresentation.id = sj.id;
      return this.planeConvex(si, sj.convexPolyhedronRepresentation, xi, xj, qi, qj, bi, bj, si, sj, justTest);
    }
    convexConvex(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest, faceListA, faceListB) {
      const sepAxis = convexConvex_sepAxis;
      if (xi.distanceTo(xj) > si.boundingSphereRadius + sj.boundingSphereRadius) {
        return;
      }
      if (si.findSeparatingAxis(sj, xi, qi, xj, qj, sepAxis, faceListA, faceListB)) {
        const res = [];
        const q = convexConvex_q;
        si.clipAgainstHull(xi, qi, sj, xj, qj, sepAxis, -100, 100, res);
        let numContacts = 0;
        for (let j = 0; j !== res.length; j++) {
          if (justTest) {
            return true;
          }
          const r = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
          const ri = r.ri;
          const rj = r.rj;
          sepAxis.negate(r.ni);
          res[j].normal.negate(q);
          q.scale(res[j].depth, q);
          res[j].point.vadd(q, ri);
          rj.copy(res[j].point);
          ri.vsub(xi, ri);
          rj.vsub(xj, rj);
          ri.vadd(xi, ri);
          ri.vsub(bi.position, ri);
          rj.vadd(xj, rj);
          rj.vsub(bj.position, rj);
          this.result.push(r);
          numContacts++;
          if (!this.enableFrictionReduction) {
            this.createFrictionEquationsFromContact(r, this.frictionResult);
          }
        }
        if (this.enableFrictionReduction && numContacts) {
          this.createFrictionFromAverage(numContacts);
        }
      }
    }
    sphereConvex(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      const v3pool = this.v3pool;
      xi.vsub(xj, convex_to_sphere);
      const normals = sj.faceNormals;
      const faces = sj.faces;
      const verts = sj.vertices;
      const R = si.radius;
      let found = false;
      for (let i = 0; i !== verts.length; i++) {
        const v = verts[i];
        const worldCorner = sphereConvex_worldCorner;
        qj.vmult(v, worldCorner);
        xj.vadd(worldCorner, worldCorner);
        const sphere_to_corner = sphereConvex_sphereToCorner;
        worldCorner.vsub(xi, sphere_to_corner);
        if (sphere_to_corner.lengthSquared() < R * R) {
          if (justTest) {
            return true;
          }
          found = true;
          const r = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
          r.ri.copy(sphere_to_corner);
          r.ri.normalize();
          r.ni.copy(r.ri);
          r.ri.scale(R, r.ri);
          worldCorner.vsub(xj, r.rj);
          r.ri.vadd(xi, r.ri);
          r.ri.vsub(bi.position, r.ri);
          r.rj.vadd(xj, r.rj);
          r.rj.vsub(bj.position, r.rj);
          this.result.push(r);
          this.createFrictionEquationsFromContact(r, this.frictionResult);
          return;
        }
      }
      for (let i = 0, nfaces = faces.length; i !== nfaces && found === false; i++) {
        const normal = normals[i];
        const face = faces[i];
        const worldNormal = sphereConvex_worldNormal;
        qj.vmult(normal, worldNormal);
        const worldPoint = sphereConvex_worldPoint;
        qj.vmult(verts[face[0]], worldPoint);
        worldPoint.vadd(xj, worldPoint);
        const worldSpherePointClosestToPlane = sphereConvex_worldSpherePointClosestToPlane;
        worldNormal.scale(-R, worldSpherePointClosestToPlane);
        xi.vadd(worldSpherePointClosestToPlane, worldSpherePointClosestToPlane);
        const penetrationVec = sphereConvex_penetrationVec;
        worldSpherePointClosestToPlane.vsub(worldPoint, penetrationVec);
        const penetration = penetrationVec.dot(worldNormal);
        const worldPointToSphere = sphereConvex_sphereToWorldPoint;
        xi.vsub(worldPoint, worldPointToSphere);
        if (penetration < 0 && worldPointToSphere.dot(worldNormal) > 0) {
          const faceVerts = [];
          for (let j = 0, Nverts = face.length; j !== Nverts; j++) {
            const worldVertex = v3pool.get();
            qj.vmult(verts[face[j]], worldVertex);
            xj.vadd(worldVertex, worldVertex);
            faceVerts.push(worldVertex);
          }
          if (pointInPolygon(faceVerts, worldNormal, xi)) {
            if (justTest) {
              return true;
            }
            found = true;
            const r = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
            worldNormal.scale(-R, r.ri);
            worldNormal.negate(r.ni);
            const penetrationVec2 = v3pool.get();
            worldNormal.scale(-penetration, penetrationVec2);
            const penetrationSpherePoint = v3pool.get();
            worldNormal.scale(-R, penetrationSpherePoint);
            xi.vsub(xj, r.rj);
            r.rj.vadd(penetrationSpherePoint, r.rj);
            r.rj.vadd(penetrationVec2, r.rj);
            r.rj.vadd(xj, r.rj);
            r.rj.vsub(bj.position, r.rj);
            r.ri.vadd(xi, r.ri);
            r.ri.vsub(bi.position, r.ri);
            v3pool.release(penetrationVec2);
            v3pool.release(penetrationSpherePoint);
            this.result.push(r);
            this.createFrictionEquationsFromContact(r, this.frictionResult);
            for (let j = 0, Nfaceverts = faceVerts.length; j !== Nfaceverts; j++) {
              v3pool.release(faceVerts[j]);
            }
            return;
          } else {
            for (let j = 0; j !== face.length; j++) {
              const v12 = v3pool.get();
              const v22 = v3pool.get();
              qj.vmult(verts[face[(j + 1) % face.length]], v12);
              qj.vmult(verts[face[(j + 2) % face.length]], v22);
              xj.vadd(v12, v12);
              xj.vadd(v22, v22);
              const edge = sphereConvex_edge;
              v22.vsub(v12, edge);
              const edgeUnit = sphereConvex_edgeUnit;
              edge.unit(edgeUnit);
              const p = v3pool.get();
              const v1_to_xi = v3pool.get();
              xi.vsub(v12, v1_to_xi);
              const dot = v1_to_xi.dot(edgeUnit);
              edgeUnit.scale(dot, p);
              p.vadd(v12, p);
              const xi_to_p = v3pool.get();
              p.vsub(xi, xi_to_p);
              if (dot > 0 && dot * dot < edge.lengthSquared() && xi_to_p.lengthSquared() < R * R) {
                if (justTest) {
                  return true;
                }
                const r = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
                p.vsub(xj, r.rj);
                p.vsub(xi, r.ni);
                r.ni.normalize();
                r.ni.scale(R, r.ri);
                r.rj.vadd(xj, r.rj);
                r.rj.vsub(bj.position, r.rj);
                r.ri.vadd(xi, r.ri);
                r.ri.vsub(bi.position, r.ri);
                this.result.push(r);
                this.createFrictionEquationsFromContact(r, this.frictionResult);
                for (let j2 = 0, Nfaceverts = faceVerts.length; j2 !== Nfaceverts; j2++) {
                  v3pool.release(faceVerts[j2]);
                }
                v3pool.release(v12);
                v3pool.release(v22);
                v3pool.release(p);
                v3pool.release(xi_to_p);
                v3pool.release(v1_to_xi);
                return;
              }
              v3pool.release(v12);
              v3pool.release(v22);
              v3pool.release(p);
              v3pool.release(xi_to_p);
              v3pool.release(v1_to_xi);
            }
          }
          for (let j = 0, Nfaceverts = faceVerts.length; j !== Nfaceverts; j++) {
            v3pool.release(faceVerts[j]);
          }
        }
      }
    }
    planeConvex(planeShape, convexShape, planePosition, convexPosition, planeQuat, convexQuat, planeBody, convexBody, si, sj, justTest) {
      const worldVertex = planeConvex_v;
      const worldNormal = planeConvex_normal;
      worldNormal.set(0, 0, 1);
      planeQuat.vmult(worldNormal, worldNormal);
      let numContacts = 0;
      const relpos2 = planeConvex_relpos;
      for (let i = 0; i !== convexShape.vertices.length; i++) {
        worldVertex.copy(convexShape.vertices[i]);
        convexQuat.vmult(worldVertex, worldVertex);
        convexPosition.vadd(worldVertex, worldVertex);
        worldVertex.vsub(planePosition, relpos2);
        const dot = worldNormal.dot(relpos2);
        if (dot <= 0) {
          if (justTest) {
            return true;
          }
          const r = this.createContactEquation(planeBody, convexBody, planeShape, convexShape, si, sj);
          const projected = planeConvex_projected;
          worldNormal.scale(worldNormal.dot(relpos2), projected);
          worldVertex.vsub(projected, projected);
          projected.vsub(planePosition, r.ri);
          r.ni.copy(worldNormal);
          worldVertex.vsub(convexPosition, r.rj);
          r.ri.vadd(planePosition, r.ri);
          r.ri.vsub(planeBody.position, r.ri);
          r.rj.vadd(convexPosition, r.rj);
          r.rj.vsub(convexBody.position, r.rj);
          this.result.push(r);
          numContacts++;
          if (!this.enableFrictionReduction) {
            this.createFrictionEquationsFromContact(r, this.frictionResult);
          }
        }
      }
      if (this.enableFrictionReduction && numContacts) {
        this.createFrictionFromAverage(numContacts);
      }
    }
    boxConvex(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      si.convexPolyhedronRepresentation.material = si.material;
      si.convexPolyhedronRepresentation.collisionResponse = si.collisionResponse;
      return this.convexConvex(si.convexPolyhedronRepresentation, sj, xi, xj, qi, qj, bi, bj, si, sj, justTest);
    }
    sphereHeightfield(sphereShape, hfShape, spherePos, hfPos, sphereQuat, hfQuat, sphereBody, hfBody, rsi, rsj, justTest) {
      const data = hfShape.data;
      const radius = sphereShape.radius;
      const w = hfShape.elementSize;
      const worldPillarOffset2 = sphereHeightfield_tmp2;
      const localSpherePos = sphereHeightfield_tmp1;
      Transform.pointToLocalFrame(hfPos, hfQuat, spherePos, localSpherePos);
      let iMinX = Math.floor((localSpherePos.x - radius) / w) - 1;
      let iMaxX = Math.ceil((localSpherePos.x + radius) / w) + 1;
      let iMinY = Math.floor((localSpherePos.y - radius) / w) - 1;
      let iMaxY = Math.ceil((localSpherePos.y + radius) / w) + 1;
      if (iMaxX < 0 || iMaxY < 0 || iMinX > data.length || iMinY > data[0].length) {
        return;
      }
      if (iMinX < 0) {
        iMinX = 0;
      }
      if (iMaxX < 0) {
        iMaxX = 0;
      }
      if (iMinY < 0) {
        iMinY = 0;
      }
      if (iMaxY < 0) {
        iMaxY = 0;
      }
      if (iMinX >= data.length) {
        iMinX = data.length - 1;
      }
      if (iMaxX >= data.length) {
        iMaxX = data.length - 1;
      }
      if (iMaxY >= data[0].length) {
        iMaxY = data[0].length - 1;
      }
      if (iMinY >= data[0].length) {
        iMinY = data[0].length - 1;
      }
      const minMax = [];
      hfShape.getRectMinMax(iMinX, iMinY, iMaxX, iMaxY, minMax);
      const min = minMax[0];
      const max = minMax[1];
      if (localSpherePos.z - radius > max || localSpherePos.z + radius < min) {
        return;
      }
      const result = this.result;
      for (let i = iMinX; i < iMaxX; i++) {
        for (let j = iMinY; j < iMaxY; j++) {
          const numContactsBefore = result.length;
          let intersecting = false;
          hfShape.getConvexTrianglePillar(i, j, false);
          Transform.pointToWorldFrame(hfPos, hfQuat, hfShape.pillarOffset, worldPillarOffset2);
          if (spherePos.distanceTo(worldPillarOffset2) < hfShape.pillarConvex.boundingSphereRadius + sphereShape.boundingSphereRadius) {
            intersecting = this.sphereConvex(sphereShape, hfShape.pillarConvex, spherePos, worldPillarOffset2, sphereQuat, hfQuat, sphereBody, hfBody, sphereShape, hfShape, justTest);
          }
          if (justTest && intersecting) {
            return true;
          }
          hfShape.getConvexTrianglePillar(i, j, true);
          Transform.pointToWorldFrame(hfPos, hfQuat, hfShape.pillarOffset, worldPillarOffset2);
          if (spherePos.distanceTo(worldPillarOffset2) < hfShape.pillarConvex.boundingSphereRadius + sphereShape.boundingSphereRadius) {
            intersecting = this.sphereConvex(sphereShape, hfShape.pillarConvex, spherePos, worldPillarOffset2, sphereQuat, hfQuat, sphereBody, hfBody, sphereShape, hfShape, justTest);
          }
          if (justTest && intersecting) {
            return true;
          }
          const numContacts = result.length - numContactsBefore;
          if (numContacts > 2) {
            return;
          }
        }
      }
    }
    boxHeightfield(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      si.convexPolyhedronRepresentation.material = si.material;
      si.convexPolyhedronRepresentation.collisionResponse = si.collisionResponse;
      return this.convexHeightfield(si.convexPolyhedronRepresentation, sj, xi, xj, qi, qj, bi, bj, si, sj, justTest);
    }
    convexHeightfield(convexShape, hfShape, convexPos, hfPos, convexQuat, hfQuat, convexBody, hfBody, rsi, rsj, justTest) {
      const data = hfShape.data;
      const w = hfShape.elementSize;
      const radius = convexShape.boundingSphereRadius;
      const worldPillarOffset2 = convexHeightfield_tmp2;
      const faceList = convexHeightfield_faceList;
      const localConvexPos = convexHeightfield_tmp1;
      Transform.pointToLocalFrame(hfPos, hfQuat, convexPos, localConvexPos);
      let iMinX = Math.floor((localConvexPos.x - radius) / w) - 1;
      let iMaxX = Math.ceil((localConvexPos.x + radius) / w) + 1;
      let iMinY = Math.floor((localConvexPos.y - radius) / w) - 1;
      let iMaxY = Math.ceil((localConvexPos.y + radius) / w) + 1;
      if (iMaxX < 0 || iMaxY < 0 || iMinX > data.length || iMinY > data[0].length) {
        return;
      }
      if (iMinX < 0) {
        iMinX = 0;
      }
      if (iMaxX < 0) {
        iMaxX = 0;
      }
      if (iMinY < 0) {
        iMinY = 0;
      }
      if (iMaxY < 0) {
        iMaxY = 0;
      }
      if (iMinX >= data.length) {
        iMinX = data.length - 1;
      }
      if (iMaxX >= data.length) {
        iMaxX = data.length - 1;
      }
      if (iMaxY >= data[0].length) {
        iMaxY = data[0].length - 1;
      }
      if (iMinY >= data[0].length) {
        iMinY = data[0].length - 1;
      }
      const minMax = [];
      hfShape.getRectMinMax(iMinX, iMinY, iMaxX, iMaxY, minMax);
      const min = minMax[0];
      const max = minMax[1];
      if (localConvexPos.z - radius > max || localConvexPos.z + radius < min) {
        return;
      }
      for (let i = iMinX; i < iMaxX; i++) {
        for (let j = iMinY; j < iMaxY; j++) {
          let intersecting = false;
          hfShape.getConvexTrianglePillar(i, j, false);
          Transform.pointToWorldFrame(hfPos, hfQuat, hfShape.pillarOffset, worldPillarOffset2);
          if (convexPos.distanceTo(worldPillarOffset2) < hfShape.pillarConvex.boundingSphereRadius + convexShape.boundingSphereRadius) {
            intersecting = this.convexConvex(convexShape, hfShape.pillarConvex, convexPos, worldPillarOffset2, convexQuat, hfQuat, convexBody, hfBody, null, null, justTest, faceList, null);
          }
          if (justTest && intersecting) {
            return true;
          }
          hfShape.getConvexTrianglePillar(i, j, true);
          Transform.pointToWorldFrame(hfPos, hfQuat, hfShape.pillarOffset, worldPillarOffset2);
          if (convexPos.distanceTo(worldPillarOffset2) < hfShape.pillarConvex.boundingSphereRadius + convexShape.boundingSphereRadius) {
            intersecting = this.convexConvex(convexShape, hfShape.pillarConvex, convexPos, worldPillarOffset2, convexQuat, hfQuat, convexBody, hfBody, null, null, justTest, faceList, null);
          }
          if (justTest && intersecting) {
            return true;
          }
        }
      }
    }
    sphereParticle(sj, si, xj, xi, qj, qi, bj, bi, rsi, rsj, justTest) {
      const normal = particleSphere_normal;
      normal.set(0, 0, 1);
      xi.vsub(xj, normal);
      const lengthSquared = normal.lengthSquared();
      if (lengthSquared <= sj.radius * sj.radius) {
        if (justTest) {
          return true;
        }
        const r = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
        normal.normalize();
        r.rj.copy(normal);
        r.rj.scale(sj.radius, r.rj);
        r.ni.copy(normal);
        r.ni.negate(r.ni);
        r.ri.set(0, 0, 0);
        this.result.push(r);
        this.createFrictionEquationsFromContact(r, this.frictionResult);
      }
    }
    planeParticle(sj, si, xj, xi, qj, qi, bj, bi, rsi, rsj, justTest) {
      const normal = particlePlane_normal;
      normal.set(0, 0, 1);
      bj.quaternion.vmult(normal, normal);
      const relpos2 = particlePlane_relpos;
      xi.vsub(bj.position, relpos2);
      const dot = normal.dot(relpos2);
      if (dot <= 0) {
        if (justTest) {
          return true;
        }
        const r = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
        r.ni.copy(normal);
        r.ni.negate(r.ni);
        r.ri.set(0, 0, 0);
        const projected = particlePlane_projected;
        normal.scale(normal.dot(xi), projected);
        xi.vsub(projected, projected);
        r.rj.copy(projected);
        this.result.push(r);
        this.createFrictionEquationsFromContact(r, this.frictionResult);
      }
    }
    boxParticle(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      si.convexPolyhedronRepresentation.material = si.material;
      si.convexPolyhedronRepresentation.collisionResponse = si.collisionResponse;
      return this.convexParticle(si.convexPolyhedronRepresentation, sj, xi, xj, qi, qj, bi, bj, si, sj, justTest);
    }
    convexParticle(sj, si, xj, xi, qj, qi, bj, bi, rsi, rsj, justTest) {
      let penetratedFaceIndex = -1;
      const penetratedFaceNormal = convexParticle_penetratedFaceNormal;
      const worldPenetrationVec = convexParticle_worldPenetrationVec;
      let minPenetration = null;
      const local = convexParticle_local;
      local.copy(xi);
      local.vsub(xj, local);
      qj.conjugate(cqj);
      cqj.vmult(local, local);
      if (sj.pointIsInside(local)) {
        if (sj.worldVerticesNeedsUpdate) {
          sj.computeWorldVertices(xj, qj);
        }
        if (sj.worldFaceNormalsNeedsUpdate) {
          sj.computeWorldFaceNormals(qj);
        }
        for (let i = 0, nfaces = sj.faces.length; i !== nfaces; i++) {
          const verts = [sj.worldVertices[sj.faces[i][0]]];
          const normal = sj.worldFaceNormals[i];
          xi.vsub(verts[0], convexParticle_vertexToParticle);
          const penetration = -normal.dot(convexParticle_vertexToParticle);
          if (minPenetration === null || Math.abs(penetration) < Math.abs(minPenetration)) {
            if (justTest) {
              return true;
            }
            minPenetration = penetration;
            penetratedFaceIndex = i;
            penetratedFaceNormal.copy(normal);
          }
        }
        if (penetratedFaceIndex !== -1) {
          const r = this.createContactEquation(bi, bj, si, sj, rsi, rsj);
          penetratedFaceNormal.scale(minPenetration, worldPenetrationVec);
          worldPenetrationVec.vadd(xi, worldPenetrationVec);
          worldPenetrationVec.vsub(xj, worldPenetrationVec);
          r.rj.copy(worldPenetrationVec);
          penetratedFaceNormal.negate(r.ni);
          r.ri.set(0, 0, 0);
          const ri = r.ri;
          const rj = r.rj;
          ri.vadd(xi, ri);
          ri.vsub(bi.position, ri);
          rj.vadd(xj, rj);
          rj.vsub(bj.position, rj);
          this.result.push(r);
          this.createFrictionEquationsFromContact(r, this.frictionResult);
        } else {
          console.warn("Point found inside convex, but did not find penetrating face!");
        }
      }
    }
    heightfieldCylinder(hfShape, convexShape, hfPos, convexPos, hfQuat, convexQuat, hfBody, convexBody, rsi, rsj, justTest) {
      return this.convexHeightfield(convexShape, hfShape, convexPos, hfPos, convexQuat, hfQuat, convexBody, hfBody, rsi, rsj, justTest);
    }
    particleCylinder(si, sj, xi, xj, qi, qj, bi, bj, rsi, rsj, justTest) {
      return this.convexParticle(sj, si, xj, xi, qj, qi, bj, bi, rsi, rsj, justTest);
    }
    sphereTrimesh(sphereShape, trimeshShape, spherePos, trimeshPos, sphereQuat, trimeshQuat, sphereBody, trimeshBody, rsi, rsj, justTest) {
      const edgeVertexA = sphereTrimesh_edgeVertexA;
      const edgeVertexB = sphereTrimesh_edgeVertexB;
      const edgeVector = sphereTrimesh_edgeVector;
      const edgeVectorUnit = sphereTrimesh_edgeVectorUnit;
      const localSpherePos = sphereTrimesh_localSpherePos;
      const tmp2 = sphereTrimesh_tmp;
      const localSphereAABB = sphereTrimesh_localSphereAABB;
      const v22 = sphereTrimesh_v2;
      const relpos2 = sphereTrimesh_relpos;
      const triangles = sphereTrimesh_triangles;
      Transform.pointToLocalFrame(trimeshPos, trimeshQuat, spherePos, localSpherePos);
      const sphereRadius = sphereShape.radius;
      localSphereAABB.lowerBound.set(localSpherePos.x - sphereRadius, localSpherePos.y - sphereRadius, localSpherePos.z - sphereRadius);
      localSphereAABB.upperBound.set(localSpherePos.x + sphereRadius, localSpherePos.y + sphereRadius, localSpherePos.z + sphereRadius);
      trimeshShape.getTrianglesInAABB(localSphereAABB, triangles);
      const v = sphereTrimesh_v;
      const radiusSquared = sphereShape.radius * sphereShape.radius;
      for (let i = 0; i < triangles.length; i++) {
        for (let j = 0; j < 3; j++) {
          trimeshShape.getVertex(trimeshShape.indices[triangles[i] * 3 + j], v);
          v.vsub(localSpherePos, relpos2);
          if (relpos2.lengthSquared() <= radiusSquared) {
            v22.copy(v);
            Transform.pointToWorldFrame(trimeshPos, trimeshQuat, v22, v);
            v.vsub(spherePos, relpos2);
            if (justTest) {
              return true;
            }
            let r = this.createContactEquation(sphereBody, trimeshBody, sphereShape, trimeshShape, rsi, rsj);
            r.ni.copy(relpos2);
            r.ni.normalize();
            r.ri.copy(r.ni);
            r.ri.scale(sphereShape.radius, r.ri);
            r.ri.vadd(spherePos, r.ri);
            r.ri.vsub(sphereBody.position, r.ri);
            r.rj.copy(v);
            r.rj.vsub(trimeshBody.position, r.rj);
            this.result.push(r);
            this.createFrictionEquationsFromContact(r, this.frictionResult);
          }
        }
      }
      for (let i = 0; i < triangles.length; i++) {
        for (let j = 0; j < 3; j++) {
          trimeshShape.getVertex(trimeshShape.indices[triangles[i] * 3 + j], edgeVertexA);
          trimeshShape.getVertex(trimeshShape.indices[triangles[i] * 3 + (j + 1) % 3], edgeVertexB);
          edgeVertexB.vsub(edgeVertexA, edgeVector);
          localSpherePos.vsub(edgeVertexB, tmp2);
          const positionAlongEdgeB = tmp2.dot(edgeVector);
          localSpherePos.vsub(edgeVertexA, tmp2);
          let positionAlongEdgeA = tmp2.dot(edgeVector);
          if (positionAlongEdgeA > 0 && positionAlongEdgeB < 0) {
            localSpherePos.vsub(edgeVertexA, tmp2);
            edgeVectorUnit.copy(edgeVector);
            edgeVectorUnit.normalize();
            positionAlongEdgeA = tmp2.dot(edgeVectorUnit);
            edgeVectorUnit.scale(positionAlongEdgeA, tmp2);
            tmp2.vadd(edgeVertexA, tmp2);
            const dist = tmp2.distanceTo(localSpherePos);
            if (dist < sphereShape.radius) {
              if (justTest) {
                return true;
              }
              const r = this.createContactEquation(sphereBody, trimeshBody, sphereShape, trimeshShape, rsi, rsj);
              tmp2.vsub(localSpherePos, r.ni);
              r.ni.normalize();
              r.ni.scale(sphereShape.radius, r.ri);
              r.ri.vadd(spherePos, r.ri);
              r.ri.vsub(sphereBody.position, r.ri);
              Transform.pointToWorldFrame(trimeshPos, trimeshQuat, tmp2, tmp2);
              tmp2.vsub(trimeshBody.position, r.rj);
              Transform.vectorToWorldFrame(trimeshQuat, r.ni, r.ni);
              Transform.vectorToWorldFrame(trimeshQuat, r.ri, r.ri);
              this.result.push(r);
              this.createFrictionEquationsFromContact(r, this.frictionResult);
            }
          }
        }
      }
      const va2 = sphereTrimesh_va;
      const vb2 = sphereTrimesh_vb;
      const vc2 = sphereTrimesh_vc;
      const normal = sphereTrimesh_normal;
      for (let i = 0, N = triangles.length; i !== N; i++) {
        trimeshShape.getTriangleVertices(triangles[i], va2, vb2, vc2);
        trimeshShape.getNormal(triangles[i], normal);
        localSpherePos.vsub(va2, tmp2);
        let dist = tmp2.dot(normal);
        normal.scale(dist, tmp2);
        localSpherePos.vsub(tmp2, tmp2);
        dist = tmp2.distanceTo(localSpherePos);
        if (Ray.pointInTriangle(tmp2, va2, vb2, vc2) && dist < sphereShape.radius) {
          if (justTest) {
            return true;
          }
          let r = this.createContactEquation(sphereBody, trimeshBody, sphereShape, trimeshShape, rsi, rsj);
          tmp2.vsub(localSpherePos, r.ni);
          r.ni.normalize();
          r.ni.scale(sphereShape.radius, r.ri);
          r.ri.vadd(spherePos, r.ri);
          r.ri.vsub(sphereBody.position, r.ri);
          Transform.pointToWorldFrame(trimeshPos, trimeshQuat, tmp2, tmp2);
          tmp2.vsub(trimeshBody.position, r.rj);
          Transform.vectorToWorldFrame(trimeshQuat, r.ni, r.ni);
          Transform.vectorToWorldFrame(trimeshQuat, r.ri, r.ri);
          this.result.push(r);
          this.createFrictionEquationsFromContact(r, this.frictionResult);
        }
      }
      triangles.length = 0;
    }
    planeTrimesh(planeShape, trimeshShape, planePos, trimeshPos, planeQuat, trimeshQuat, planeBody, trimeshBody, rsi, rsj, justTest) {
      const v = new Vec3();
      const normal = planeTrimesh_normal;
      normal.set(0, 0, 1);
      planeQuat.vmult(normal, normal);
      for (let i = 0; i < trimeshShape.vertices.length / 3; i++) {
        trimeshShape.getVertex(i, v);
        const v22 = new Vec3();
        v22.copy(v);
        Transform.pointToWorldFrame(trimeshPos, trimeshQuat, v22, v);
        const relpos2 = planeTrimesh_relpos;
        v.vsub(planePos, relpos2);
        const dot = normal.dot(relpos2);
        if (dot <= 0) {
          if (justTest) {
            return true;
          }
          const r = this.createContactEquation(planeBody, trimeshBody, planeShape, trimeshShape, rsi, rsj);
          r.ni.copy(normal);
          const projected = planeTrimesh_projected;
          normal.scale(relpos2.dot(normal), projected);
          v.vsub(projected, projected);
          r.ri.copy(projected);
          r.ri.vsub(planeBody.position, r.ri);
          r.rj.copy(v);
          r.rj.vsub(trimeshBody.position, r.rj);
          this.result.push(r);
          this.createFrictionEquationsFromContact(r, this.frictionResult);
        }
      }
    }
    // convexTrimesh(
    //   si: ConvexPolyhedron, sj: Trimesh, xi: Vec3, xj: Vec3, qi: Quaternion, qj: Quaternion,
    //   bi: Body, bj: Body, rsi?: Shape | null, rsj?: Shape | null,
    //   faceListA?: number[] | null, faceListB?: number[] | null,
    // ) {
    //   const sepAxis = convexConvex_sepAxis;
    //   if(xi.distanceTo(xj) > si.boundingSphereRadius + sj.boundingSphereRadius){
    //       return;
    //   }
    //   // Construct a temp hull for each triangle
    //   const hullB = new ConvexPolyhedron();
    //   hullB.faces = [[0,1,2]];
    //   const va = new Vec3();
    //   const vb = new Vec3();
    //   const vc = new Vec3();
    //   hullB.vertices = [
    //       va,
    //       vb,
    //       vc
    //   ];
    //   for (let i = 0; i < sj.indices.length / 3; i++) {
    //       const triangleNormal = new Vec3();
    //       sj.getNormal(i, triangleNormal);
    //       hullB.faceNormals = [triangleNormal];
    //       sj.getTriangleVertices(i, va, vb, vc);
    //       let d = si.testSepAxis(triangleNormal, hullB, xi, qi, xj, qj);
    //       if(!d){
    //           triangleNormal.scale(-1, triangleNormal);
    //           d = si.testSepAxis(triangleNormal, hullB, xi, qi, xj, qj);
    //           if(!d){
    //               continue;
    //           }
    //       }
    //       const res: ConvexPolyhedronContactPoint[] = [];
    //       const q = convexConvex_q;
    //       si.clipAgainstHull(xi,qi,hullB,xj,qj,triangleNormal,-100,100,res);
    //       for(let j = 0; j !== res.length; j++){
    //           const r = this.createContactEquation(bi,bj,si,sj,rsi,rsj),
    //               ri = r.ri,
    //               rj = r.rj;
    //           r.ni.copy(triangleNormal);
    //           r.ni.negate(r.ni);
    //           res[j].normal.negate(q);
    //           q.mult(res[j].depth, q);
    //           res[j].point.vadd(q, ri);
    //           rj.copy(res[j].point);
    //           // Contact points are in world coordinates. Transform back to relative
    //           ri.vsub(xi,ri);
    //           rj.vsub(xj,rj);
    //           // Make relative to bodies
    //           ri.vadd(xi, ri);
    //           ri.vsub(bi.position, ri);
    //           rj.vadd(xj, rj);
    //           rj.vsub(bj.position, rj);
    //           result.push(r);
    //       }
    //   }
    // }
  };
  var averageNormal = new Vec3();
  var averageContactPointA = new Vec3();
  var averageContactPointB = new Vec3();
  var tmpVec1 = new Vec3();
  var tmpVec2 = new Vec3();
  var tmpQuat1 = new Quaternion();
  var tmpQuat2 = new Quaternion();
  var planeTrimesh_normal = new Vec3();
  var planeTrimesh_relpos = new Vec3();
  var planeTrimesh_projected = new Vec3();
  var sphereTrimesh_normal = new Vec3();
  var sphereTrimesh_relpos = new Vec3();
  new Vec3();
  var sphereTrimesh_v = new Vec3();
  var sphereTrimesh_v2 = new Vec3();
  var sphereTrimesh_edgeVertexA = new Vec3();
  var sphereTrimesh_edgeVertexB = new Vec3();
  var sphereTrimesh_edgeVector = new Vec3();
  var sphereTrimesh_edgeVectorUnit = new Vec3();
  var sphereTrimesh_localSpherePos = new Vec3();
  var sphereTrimesh_tmp = new Vec3();
  var sphereTrimesh_va = new Vec3();
  var sphereTrimesh_vb = new Vec3();
  var sphereTrimesh_vc = new Vec3();
  var sphereTrimesh_localSphereAABB = new AABB();
  var sphereTrimesh_triangles = [];
  var point_on_plane_to_sphere = new Vec3();
  var plane_to_sphere_ortho = new Vec3();
  var pointInPolygon_edge = new Vec3();
  var pointInPolygon_edge_x_normal = new Vec3();
  var pointInPolygon_vtp = new Vec3();
  function pointInPolygon(verts, normal, p) {
    let positiveResult = null;
    const N = verts.length;
    for (let i = 0; i !== N; i++) {
      const v = verts[i];
      const edge = pointInPolygon_edge;
      verts[(i + 1) % N].vsub(v, edge);
      const edge_x_normal = pointInPolygon_edge_x_normal;
      edge.cross(normal, edge_x_normal);
      const vertex_to_p = pointInPolygon_vtp;
      p.vsub(v, vertex_to_p);
      const r = edge_x_normal.dot(vertex_to_p);
      if (positiveResult === null || r > 0 && positiveResult === true || r <= 0 && positiveResult === false) {
        if (positiveResult === null) {
          positiveResult = r > 0;
        }
        continue;
      } else {
        return false;
      }
    }
    return true;
  }
  var box_to_sphere = new Vec3();
  var sphereBox_ns = new Vec3();
  var sphereBox_ns1 = new Vec3();
  var sphereBox_ns2 = new Vec3();
  var sphereBox_sides = [new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3(), new Vec3()];
  var sphereBox_sphere_to_corner = new Vec3();
  var sphereBox_side_ns = new Vec3();
  var sphereBox_side_ns1 = new Vec3();
  var sphereBox_side_ns2 = new Vec3();
  var convex_to_sphere = new Vec3();
  var sphereConvex_edge = new Vec3();
  var sphereConvex_edgeUnit = new Vec3();
  var sphereConvex_sphereToCorner = new Vec3();
  var sphereConvex_worldCorner = new Vec3();
  var sphereConvex_worldNormal = new Vec3();
  var sphereConvex_worldPoint = new Vec3();
  var sphereConvex_worldSpherePointClosestToPlane = new Vec3();
  var sphereConvex_penetrationVec = new Vec3();
  var sphereConvex_sphereToWorldPoint = new Vec3();
  new Vec3();
  new Vec3();
  var planeConvex_v = new Vec3();
  var planeConvex_normal = new Vec3();
  var planeConvex_relpos = new Vec3();
  var planeConvex_projected = new Vec3();
  var convexConvex_sepAxis = new Vec3();
  var convexConvex_q = new Vec3();
  var particlePlane_normal = new Vec3();
  var particlePlane_relpos = new Vec3();
  var particlePlane_projected = new Vec3();
  var particleSphere_normal = new Vec3();
  var cqj = new Quaternion();
  var convexParticle_local = new Vec3();
  new Vec3();
  var convexParticle_penetratedFaceNormal = new Vec3();
  var convexParticle_vertexToParticle = new Vec3();
  var convexParticle_worldPenetrationVec = new Vec3();
  var convexHeightfield_tmp1 = new Vec3();
  var convexHeightfield_tmp2 = new Vec3();
  var convexHeightfield_faceList = [0];
  var sphereHeightfield_tmp1 = new Vec3();
  var sphereHeightfield_tmp2 = new Vec3();
  var OverlapKeeper = class {
    /**
     * @todo Remove useless constructor
     */
    constructor() {
      this.current = [];
      this.previous = [];
    }
    /**
     * getKey
     */
    getKey(i, j) {
      if (j < i) {
        const temp = j;
        j = i;
        i = temp;
      }
      return i << 16 | j;
    }
    /**
     * set
     */
    set(i, j) {
      const key = this.getKey(i, j);
      const current = this.current;
      let index = 0;
      while (key > current[index]) {
        index++;
      }
      if (key === current[index]) {
        return;
      }
      for (let j2 = current.length - 1; j2 >= index; j2--) {
        current[j2 + 1] = current[j2];
      }
      current[index] = key;
    }
    /**
     * tick
     */
    tick() {
      const tmp2 = this.current;
      this.current = this.previous;
      this.previous = tmp2;
      this.current.length = 0;
    }
    /**
     * getDiff
     */
    getDiff(additions2, removals2) {
      const a2 = this.current;
      const b2 = this.previous;
      const al = a2.length;
      const bl = b2.length;
      let j = 0;
      for (let i = 0; i < al; i++) {
        let found = false;
        const keyA = a2[i];
        while (keyA > b2[j]) {
          j++;
        }
        found = keyA === b2[j];
        if (!found) {
          unpackAndPush(additions2, keyA);
        }
      }
      j = 0;
      for (let i = 0; i < bl; i++) {
        let found = false;
        const keyB = b2[i];
        while (keyB > a2[j]) {
          j++;
        }
        found = a2[j] === keyB;
        if (!found) {
          unpackAndPush(removals2, keyB);
        }
      }
    }
  };
  function unpackAndPush(array, key) {
    array.push((key & 4294901760) >> 16, key & 65535);
  }
  var getKey = (i, j) => i < j ? `${i}-${j}` : `${j}-${i}`;
  var TupleDictionary = class {
    constructor() {
      this.data = {
        keys: []
      };
    }
    /** get */
    get(i, j) {
      const key = getKey(i, j);
      return this.data[key];
    }
    /** set */
    set(i, j, value) {
      const key = getKey(i, j);
      if (!this.get(i, j)) {
        this.data.keys.push(key);
      }
      this.data[key] = value;
    }
    /** delete */
    delete(i, j) {
      const key = getKey(i, j);
      const index = this.data.keys.indexOf(key);
      if (index !== -1) {
        this.data.keys.splice(index, 1);
      }
      delete this.data[key];
    }
    /** reset */
    reset() {
      const data = this.data;
      const keys = data.keys;
      while (keys.length > 0) {
        const key = keys.pop();
        delete data[key];
      }
    }
  };
  var World = class extends EventTarget {
    /**
     * Currently / last used timestep. Is set to -1 if not available. This value is updated before each internal step, which means that it is "fresh" inside event callbacks.
     */
    /**
     * Makes bodies go to sleep when they've been inactive.
     * @default false
     */
    /**
     * All the current contacts (instances of ContactEquation) in the world.
     */
    /**
     * How often to normalize quaternions. Set to 0 for every step, 1 for every second etc.. A larger value increases performance. If bodies tend to explode, set to a smaller value (zero to be sure nothing can go wrong).
     * @default 0
     */
    /**
     * Set to true to use fast quaternion normalization. It is often enough accurate to use.
     * If bodies tend to explode, set to false.
     * @default false
     */
    /**
     * The wall-clock time since simulation start.
     */
    /**
     * Number of timesteps taken since start.
     */
    /**
     * Default and last timestep sizes.
     */
    /**
     * The gravity of the world.
     */
    /**
     * Gravity to use when approximating the friction max force (mu*mass*gravity).
     * If undefined, global gravity will be used.
     * Use to enable friction in a World with a null gravity vector (no gravity).
     */
    /**
     * The broadphase algorithm to use.
     * @default NaiveBroadphase
     */
    /**
     * All bodies in this world
     */
    /**
     * True if any bodies are not sleeping, false if every body is sleeping.
     */
    /**
     * The solver algorithm to use.
     * @default GSSolver
     */
    /**
     * collisionMatrix
     */
    /**
     * CollisionMatrix from the previous step.
     */
    /**
     * All added contactmaterials.
     */
    /**
     * Used to look up a ContactMaterial given two instances of Material.
     */
    /**
     * The default material of the bodies.
     */
    /**
     * This contact material is used if no suitable contactmaterial is found for a contact.
     */
    /**
     * Time accumulator for interpolation.
     * @see https://gafferongames.com/game-physics/fix-your-timestep/
     */
    /**
     * Dispatched after a body has been added to the world.
     */
    /**
     * Dispatched after a body has been removed from the world.
     */
    constructor(options) {
      if (options === void 0) {
        options = {};
      }
      super();
      this.dt = -1;
      this.allowSleep = !!options.allowSleep;
      this.contacts = [];
      this.frictionEquations = [];
      this.quatNormalizeSkip = options.quatNormalizeSkip !== void 0 ? options.quatNormalizeSkip : 0;
      this.quatNormalizeFast = options.quatNormalizeFast !== void 0 ? options.quatNormalizeFast : false;
      this.time = 0;
      this.stepnumber = 0;
      this.default_dt = 1 / 60;
      this.nextId = 0;
      this.gravity = new Vec3();
      if (options.gravity) {
        this.gravity.copy(options.gravity);
      }
      if (options.frictionGravity) {
        this.frictionGravity = new Vec3();
        this.frictionGravity.copy(options.frictionGravity);
      }
      this.broadphase = options.broadphase !== void 0 ? options.broadphase : new NaiveBroadphase();
      this.bodies = [];
      this.hasActiveBodies = false;
      this.solver = options.solver !== void 0 ? options.solver : new GSSolver();
      this.constraints = [];
      this.narrowphase = new Narrowphase(this);
      this.collisionMatrix = new ArrayCollisionMatrix();
      this.collisionMatrixPrevious = new ArrayCollisionMatrix();
      this.bodyOverlapKeeper = new OverlapKeeper();
      this.shapeOverlapKeeper = new OverlapKeeper();
      this.contactmaterials = [];
      this.contactMaterialTable = new TupleDictionary();
      this.defaultMaterial = new Material("default");
      this.defaultContactMaterial = new ContactMaterial(this.defaultMaterial, this.defaultMaterial, {
        friction: 0.3,
        restitution: 0
      });
      this.doProfiling = false;
      this.profile = {
        solve: 0,
        makeContactConstraints: 0,
        broadphase: 0,
        integrate: 0,
        narrowphase: 0
      };
      this.accumulator = 0;
      this.subsystems = [];
      this.addBodyEvent = {
        type: "addBody",
        body: null
      };
      this.removeBodyEvent = {
        type: "removeBody",
        body: null
      };
      this.idToBodyMap = {};
      this.broadphase.setWorld(this);
    }
    /**
     * Get the contact material between materials m1 and m2
     * @return The contact material if it was found.
     */
    getContactMaterial(m1, m2) {
      return this.contactMaterialTable.get(m1.id, m2.id);
    }
    /**
     * Store old collision state info
     */
    collisionMatrixTick() {
      const temp = this.collisionMatrixPrevious;
      this.collisionMatrixPrevious = this.collisionMatrix;
      this.collisionMatrix = temp;
      this.collisionMatrix.reset();
      this.bodyOverlapKeeper.tick();
      this.shapeOverlapKeeper.tick();
    }
    /**
     * Add a constraint to the simulation.
     */
    addConstraint(c2) {
      this.constraints.push(c2);
    }
    /**
     * Removes a constraint
     */
    removeConstraint(c2) {
      const idx = this.constraints.indexOf(c2);
      if (idx !== -1) {
        this.constraints.splice(idx, 1);
      }
    }
    /**
     * Raycast test
     * @deprecated Use .raycastAll, .raycastClosest or .raycastAny instead.
     */
    rayTest(from, to, result) {
      if (result instanceof RaycastResult) {
        this.raycastClosest(from, to, {
          skipBackfaces: true
        }, result);
      } else {
        this.raycastAll(from, to, {
          skipBackfaces: true
        }, result);
      }
    }
    /**
     * Ray cast against all bodies. The provided callback will be executed for each hit with a RaycastResult as single argument.
     * @return True if any body was hit.
     */
    raycastAll(from, to, options, callback) {
      if (options === void 0) {
        options = {};
      }
      options.mode = Ray.ALL;
      options.from = from;
      options.to = to;
      options.callback = callback;
      return tmpRay.intersectWorld(this, options);
    }
    /**
     * Ray cast, and stop at the first result. Note that the order is random - but the method is fast.
     * @return True if any body was hit.
     */
    raycastAny(from, to, options, result) {
      if (options === void 0) {
        options = {};
      }
      options.mode = Ray.ANY;
      options.from = from;
      options.to = to;
      options.result = result;
      return tmpRay.intersectWorld(this, options);
    }
    /**
     * Ray cast, and return information of the closest hit.
     * @return True if any body was hit.
     */
    raycastClosest(from, to, options, result) {
      if (options === void 0) {
        options = {};
      }
      options.mode = Ray.CLOSEST;
      options.from = from;
      options.to = to;
      options.result = result;
      return tmpRay.intersectWorld(this, options);
    }
    /**
     * Add a rigid body to the simulation.
     * @todo If the simulation has not yet started, why recrete and copy arrays for each body? Accumulate in dynamic arrays in this case.
     * @todo Adding an array of bodies should be possible. This would save some loops too
     */
    addBody(body) {
      if (this.bodies.includes(body)) {
        return;
      }
      body.index = this.bodies.length;
      this.bodies.push(body);
      body.world = this;
      body.initPosition.copy(body.position);
      body.initVelocity.copy(body.velocity);
      body.timeLastSleepy = this.time;
      if (body instanceof Body) {
        body.initAngularVelocity.copy(body.angularVelocity);
        body.initQuaternion.copy(body.quaternion);
      }
      this.collisionMatrix.setNumObjects(this.bodies.length);
      this.addBodyEvent.body = body;
      this.idToBodyMap[body.id] = body;
      this.dispatchEvent(this.addBodyEvent);
    }
    /**
     * Remove a rigid body from the simulation.
     */
    removeBody(body) {
      body.world = null;
      const n = this.bodies.length - 1;
      const bodies = this.bodies;
      const idx = bodies.indexOf(body);
      if (idx !== -1) {
        bodies.splice(idx, 1);
        for (let i = 0; i !== bodies.length; i++) {
          bodies[i].index = i;
        }
        this.collisionMatrix.setNumObjects(n);
        this.removeBodyEvent.body = body;
        delete this.idToBodyMap[body.id];
        this.dispatchEvent(this.removeBodyEvent);
      }
    }
    getBodyById(id) {
      return this.idToBodyMap[id];
    }
    /**
     * @todo Make a faster map
     */
    getShapeById(id) {
      const bodies = this.bodies;
      for (let i = 0; i < bodies.length; i++) {
        const shapes = bodies[i].shapes;
        for (let j = 0; j < shapes.length; j++) {
          const shape = shapes[j];
          if (shape.id === id) {
            return shape;
          }
        }
      }
      return null;
    }
    /**
     * Adds a contact material to the World
     */
    addContactMaterial(cmat) {
      this.contactmaterials.push(cmat);
      this.contactMaterialTable.set(cmat.materials[0].id, cmat.materials[1].id, cmat);
    }
    /**
     * Removes a contact material from the World.
     */
    removeContactMaterial(cmat) {
      const idx = this.contactmaterials.indexOf(cmat);
      if (idx === -1) {
        return;
      }
      this.contactmaterials.splice(idx, 1);
      this.contactMaterialTable.delete(cmat.materials[0].id, cmat.materials[1].id);
    }
    /**
     * Step the simulation forward keeping track of last called time
     * to be able to step the world at a fixed rate, independently of framerate.
     *
     * @param dt The fixed time step size to use (default: 1 / 60).
     * @param maxSubSteps Maximum number of fixed steps to take per function call (default: 10).
     * @see https://gafferongames.com/post/fix_your_timestep/
     * @example
     *     // Run the simulation independently of framerate every 1 / 60 ms
     *     world.fixedStep()
     */
    fixedStep(dt, maxSubSteps) {
      if (dt === void 0) {
        dt = 1 / 60;
      }
      if (maxSubSteps === void 0) {
        maxSubSteps = 10;
      }
      const time = performance.now() / 1e3;
      if (!this.lastCallTime) {
        this.step(dt, void 0, maxSubSteps);
      } else {
        const timeSinceLastCalled = time - this.lastCallTime;
        this.step(dt, timeSinceLastCalled, maxSubSteps);
      }
      this.lastCallTime = time;
    }
    /**
     * Step the physics world forward in time.
     *
     * There are two modes. The simple mode is fixed timestepping without interpolation. In this case you only use the first argument. The second case uses interpolation. In that you also provide the time since the function was last used, as well as the maximum fixed timesteps to take.
     *
     * @param dt The fixed time step size to use.
     * @param timeSinceLastCalled The time elapsed since the function was last called.
     * @param maxSubSteps Maximum number of fixed steps to take per function call (default: 10).
     * @see https://web.archive.org/web/20180426154531/http://bulletphysics.org/mediawiki-1.5.8/index.php/Stepping_The_World#What_do_the_parameters_to_btDynamicsWorld::stepSimulation_mean.3F
     * @example
     *     // fixed timestepping without interpolation
     *     world.step(1 / 60)
     */
    step(dt, timeSinceLastCalled, maxSubSteps) {
      if (maxSubSteps === void 0) {
        maxSubSteps = 10;
      }
      if (timeSinceLastCalled === void 0) {
        this.internalStep(dt);
        this.time += dt;
      } else {
        this.accumulator += timeSinceLastCalled;
        const t0 = performance.now();
        let substeps = 0;
        while (this.accumulator >= dt && substeps < maxSubSteps) {
          this.internalStep(dt);
          this.accumulator -= dt;
          substeps++;
          if (performance.now() - t0 > dt * 1e3) {
            break;
          }
        }
        this.accumulator = this.accumulator % dt;
        const t = this.accumulator / dt;
        for (let j = 0; j !== this.bodies.length; j++) {
          const b2 = this.bodies[j];
          b2.previousPosition.lerp(b2.position, t, b2.interpolatedPosition);
          b2.previousQuaternion.slerp(b2.quaternion, t, b2.interpolatedQuaternion);
          b2.previousQuaternion.normalize();
        }
        this.time += timeSinceLastCalled;
      }
    }
    internalStep(dt) {
      this.dt = dt;
      const contacts = this.contacts;
      const p1 = World_step_p1;
      const p2 = World_step_p2;
      const N = this.bodies.length;
      const bodies = this.bodies;
      const solver = this.solver;
      const gravity = this.gravity;
      const doProfiling = this.doProfiling;
      const profile = this.profile;
      const DYNAMIC = Body.DYNAMIC;
      let profilingStart = -Infinity;
      const constraints = this.constraints;
      const frictionEquationPool = World_step_frictionEquationPool;
      gravity.length();
      const gx = gravity.x;
      const gy = gravity.y;
      const gz = gravity.z;
      let i = 0;
      if (doProfiling) {
        profilingStart = performance.now();
      }
      for (i = 0; i !== N; i++) {
        const bi = bodies[i];
        if (bi.type === DYNAMIC) {
          const f = bi.force;
          const m = bi.mass;
          f.x += m * gx;
          f.y += m * gy;
          f.z += m * gz;
        }
      }
      for (let i2 = 0, Nsubsystems = this.subsystems.length; i2 !== Nsubsystems; i2++) {
        this.subsystems[i2].update();
      }
      if (doProfiling) {
        profilingStart = performance.now();
      }
      p1.length = 0;
      p2.length = 0;
      this.broadphase.collisionPairs(this, p1, p2);
      if (doProfiling) {
        profile.broadphase = performance.now() - profilingStart;
      }
      let Nconstraints = constraints.length;
      for (i = 0; i !== Nconstraints; i++) {
        const c2 = constraints[i];
        if (!c2.collideConnected) {
          for (let j = p1.length - 1; j >= 0; j -= 1) {
            if (c2.bodyA === p1[j] && c2.bodyB === p2[j] || c2.bodyB === p1[j] && c2.bodyA === p2[j]) {
              p1.splice(j, 1);
              p2.splice(j, 1);
            }
          }
        }
      }
      this.collisionMatrixTick();
      if (doProfiling) {
        profilingStart = performance.now();
      }
      const oldcontacts = World_step_oldContacts;
      const NoldContacts = contacts.length;
      for (i = 0; i !== NoldContacts; i++) {
        oldcontacts.push(contacts[i]);
      }
      contacts.length = 0;
      const NoldFrictionEquations = this.frictionEquations.length;
      for (i = 0; i !== NoldFrictionEquations; i++) {
        frictionEquationPool.push(this.frictionEquations[i]);
      }
      this.frictionEquations.length = 0;
      this.narrowphase.getContacts(
        p1,
        p2,
        this,
        contacts,
        oldcontacts,
        // To be reused
        this.frictionEquations,
        frictionEquationPool
      );
      if (doProfiling) {
        profile.narrowphase = performance.now() - profilingStart;
      }
      if (doProfiling) {
        profilingStart = performance.now();
      }
      for (i = 0; i < this.frictionEquations.length; i++) {
        solver.addEquation(this.frictionEquations[i]);
      }
      const ncontacts = contacts.length;
      for (let k = 0; k !== ncontacts; k++) {
        const c2 = contacts[k];
        const bi = c2.bi;
        const bj = c2.bj;
        const si = c2.si;
        const sj = c2.sj;
        let cm;
        if (bi.material && bj.material) {
          cm = this.getContactMaterial(bi.material, bj.material) || this.defaultContactMaterial;
        } else {
          cm = this.defaultContactMaterial;
        }
        cm.friction;
        if (bi.material && bj.material) {
          if (bi.material.friction >= 0 && bj.material.friction >= 0) {
            bi.material.friction * bj.material.friction;
          }
          if (bi.material.restitution >= 0 && bj.material.restitution >= 0) {
            c2.restitution = bi.material.restitution * bj.material.restitution;
          }
        }
        solver.addEquation(c2);
        if (bi.allowSleep && bi.type === Body.DYNAMIC && bi.sleepState === Body.SLEEPING && bj.sleepState === Body.AWAKE && bj.type !== Body.STATIC) {
          const speedSquaredB = bj.velocity.lengthSquared() + bj.angularVelocity.lengthSquared();
          const speedLimitSquaredB = bj.sleepSpeedLimit ** 2;
          if (speedSquaredB >= speedLimitSquaredB * 2) {
            bi.wakeUpAfterNarrowphase = true;
          }
        }
        if (bj.allowSleep && bj.type === Body.DYNAMIC && bj.sleepState === Body.SLEEPING && bi.sleepState === Body.AWAKE && bi.type !== Body.STATIC) {
          const speedSquaredA = bi.velocity.lengthSquared() + bi.angularVelocity.lengthSquared();
          const speedLimitSquaredA = bi.sleepSpeedLimit ** 2;
          if (speedSquaredA >= speedLimitSquaredA * 2) {
            bj.wakeUpAfterNarrowphase = true;
          }
        }
        this.collisionMatrix.set(bi, bj, true);
        if (!this.collisionMatrixPrevious.get(bi, bj)) {
          World_step_collideEvent.body = bj;
          World_step_collideEvent.contact = c2;
          bi.dispatchEvent(World_step_collideEvent);
          World_step_collideEvent.body = bi;
          bj.dispatchEvent(World_step_collideEvent);
        }
        this.bodyOverlapKeeper.set(bi.id, bj.id);
        this.shapeOverlapKeeper.set(si.id, sj.id);
      }
      this.emitContactEvents();
      if (doProfiling) {
        profile.makeContactConstraints = performance.now() - profilingStart;
        profilingStart = performance.now();
      }
      for (i = 0; i !== N; i++) {
        const bi = bodies[i];
        if (bi.wakeUpAfterNarrowphase) {
          bi.wakeUp();
          bi.wakeUpAfterNarrowphase = false;
        }
      }
      Nconstraints = constraints.length;
      for (i = 0; i !== Nconstraints; i++) {
        const c2 = constraints[i];
        c2.update();
        for (let j = 0, Neq = c2.equations.length; j !== Neq; j++) {
          const eq = c2.equations[j];
          solver.addEquation(eq);
        }
      }
      solver.solve(dt, this);
      if (doProfiling) {
        profile.solve = performance.now() - profilingStart;
      }
      solver.removeAllEquations();
      const pow = Math.pow;
      for (i = 0; i !== N; i++) {
        const bi = bodies[i];
        if (bi.type & DYNAMIC) {
          const ld = pow(1 - bi.linearDamping, dt);
          const v = bi.velocity;
          v.scale(ld, v);
          const av = bi.angularVelocity;
          if (av) {
            const ad = pow(1 - bi.angularDamping, dt);
            av.scale(ad, av);
          }
        }
      }
      this.dispatchEvent(World_step_preStepEvent);
      if (doProfiling) {
        profilingStart = performance.now();
      }
      const stepnumber = this.stepnumber;
      const quatNormalize = stepnumber % (this.quatNormalizeSkip + 1) === 0;
      const quatNormalizeFast = this.quatNormalizeFast;
      for (i = 0; i !== N; i++) {
        bodies[i].integrate(dt, quatNormalize, quatNormalizeFast);
      }
      this.clearForces();
      this.broadphase.dirty = true;
      if (doProfiling) {
        profile.integrate = performance.now() - profilingStart;
      }
      this.stepnumber += 1;
      this.dispatchEvent(World_step_postStepEvent);
      let hasActiveBodies = true;
      if (this.allowSleep) {
        hasActiveBodies = false;
        for (i = 0; i !== N; i++) {
          const bi = bodies[i];
          bi.sleepTick(this.time);
          if (bi.sleepState !== Body.SLEEPING) {
            hasActiveBodies = true;
          }
        }
      }
      this.hasActiveBodies = hasActiveBodies;
    }
    emitContactEvents() {
      const hasBeginContact = this.hasAnyEventListener("beginContact");
      const hasEndContact = this.hasAnyEventListener("endContact");
      if (hasBeginContact || hasEndContact) {
        this.bodyOverlapKeeper.getDiff(additions, removals);
      }
      if (hasBeginContact) {
        for (let i = 0, l = additions.length; i < l; i += 2) {
          beginContactEvent.bodyA = this.getBodyById(additions[i]);
          beginContactEvent.bodyB = this.getBodyById(additions[i + 1]);
          this.dispatchEvent(beginContactEvent);
        }
        beginContactEvent.bodyA = beginContactEvent.bodyB = null;
      }
      if (hasEndContact) {
        for (let i = 0, l = removals.length; i < l; i += 2) {
          endContactEvent.bodyA = this.getBodyById(removals[i]);
          endContactEvent.bodyB = this.getBodyById(removals[i + 1]);
          this.dispatchEvent(endContactEvent);
        }
        endContactEvent.bodyA = endContactEvent.bodyB = null;
      }
      additions.length = removals.length = 0;
      const hasBeginShapeContact = this.hasAnyEventListener("beginShapeContact");
      const hasEndShapeContact = this.hasAnyEventListener("endShapeContact");
      if (hasBeginShapeContact || hasEndShapeContact) {
        this.shapeOverlapKeeper.getDiff(additions, removals);
      }
      if (hasBeginShapeContact) {
        for (let i = 0, l = additions.length; i < l; i += 2) {
          const shapeA = this.getShapeById(additions[i]);
          const shapeB = this.getShapeById(additions[i + 1]);
          beginShapeContactEvent.shapeA = shapeA;
          beginShapeContactEvent.shapeB = shapeB;
          if (shapeA) beginShapeContactEvent.bodyA = shapeA.body;
          if (shapeB) beginShapeContactEvent.bodyB = shapeB.body;
          this.dispatchEvent(beginShapeContactEvent);
        }
        beginShapeContactEvent.bodyA = beginShapeContactEvent.bodyB = beginShapeContactEvent.shapeA = beginShapeContactEvent.shapeB = null;
      }
      if (hasEndShapeContact) {
        for (let i = 0, l = removals.length; i < l; i += 2) {
          const shapeA = this.getShapeById(removals[i]);
          const shapeB = this.getShapeById(removals[i + 1]);
          endShapeContactEvent.shapeA = shapeA;
          endShapeContactEvent.shapeB = shapeB;
          if (shapeA) endShapeContactEvent.bodyA = shapeA.body;
          if (shapeB) endShapeContactEvent.bodyB = shapeB.body;
          this.dispatchEvent(endShapeContactEvent);
        }
        endShapeContactEvent.bodyA = endShapeContactEvent.bodyB = endShapeContactEvent.shapeA = endShapeContactEvent.shapeB = null;
      }
    }
    /**
     * Sets all body forces in the world to zero.
     */
    clearForces() {
      const bodies = this.bodies;
      const N = bodies.length;
      for (let i = 0; i !== N; i++) {
        const b2 = bodies[i];
        b2.force;
        b2.torque;
        b2.force.set(0, 0, 0);
        b2.torque.set(0, 0, 0);
      }
    }
  };
  new AABB();
  var tmpRay = new Ray();
  var performance = globalThis.performance || {};
  if (!performance.now) {
    let nowOffset = Date.now();
    if (performance.timing && performance.timing.navigationStart) {
      nowOffset = performance.timing.navigationStart;
    }
    performance.now = () => Date.now() - nowOffset;
  }
  new Vec3();
  var World_step_postStepEvent = {
    type: "postStep"
  };
  var World_step_preStepEvent = {
    type: "preStep"
  };
  var World_step_collideEvent = {
    type: Body.COLLIDE_EVENT_NAME,
    body: null,
    contact: null
  };
  var World_step_oldContacts = [];
  var World_step_frictionEquationPool = [];
  var World_step_p1 = [];
  var World_step_p2 = [];
  var additions = [];
  var removals = [];
  var beginContactEvent = {
    type: "beginContact",
    bodyA: null,
    bodyB: null
  };
  var endContactEvent = {
    type: "endContact",
    bodyA: null,
    bodyB: null
  };
  var beginShapeContactEvent = {
    type: "beginShapeContact",
    bodyA: null,
    bodyB: null,
    shapeA: null,
    shapeB: null
  };
  var endShapeContactEvent = {
    type: "endShapeContact",
    bodyA: null,
    bodyB: null,
    shapeA: null,
    shapeB: null
  };
  return __toCommonJS(cannon_es_exports);
})();
if(typeof module!=='undefined'&&module.exports)module.exports=CANNON;
/* Living arenas: what is in each place, and the physics it follows. No drawing here. Runs in the browser and in Node.
   Every loose thing is a rigid body in cannon-es with a real mass. Mechs are bodies too, so they push, get blocked and get carried.
   One arena metre is about 2.4 m of the mechs' world, and a mech of scale 1 has mass 1. */
(function (root) {
  'use strict';
  const C = CANNON, V = (x, y, z) => new C.Vec3(x, y, z);
  const G = 15, UP = V(0, 1, 0), GROUND = 1, THING = 2, MECH = 4, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;
  const INFO = {
    foundry: { name: 'Foundry', tip: 'Shove your rival into the lava. The hotter they are, the further they slide', lava: 16.5 },
    harbour: { name: 'Harbour', tip: 'Touch a yellow lever to drop the crane load. Water cools you but slows you', x: 22, z: 14 },
    city: { name: 'City', tip: 'Slam a building and it falls away from you. Shoot it and it falls towards you', x: 20, z: 20 },
    rig: { name: 'Oil rig', tip: 'The deck leans towards the heavier side, and everything loose slides', sea: [18, 13] }
  };
  /* The share of a mech's hull each thing takes at full speed. Slower hits take less. */
  const HURT = { container: .12, ingot: .08, car: .06, chunk: .05, upper: .12, tank: .1, tram: .12, drum: .04, tanker: .09, crate: .08, pole: .08, mech: .06 };
  const PAINT = [0x3c6fa8, 0xe4553f, 0x4f8f5a, 0xf0ebe0];

  function World(g, id, H) {
    const me = this, info = INFO[id]; Object.assign(this, { g, id, info, H, ev: g.ev, t: 0, things: [], todo: [], n: 0, levers: [], marks: [], puddles: [], stats: { lava: 0, hits: {}, fell: 0, bent: 0, thrown: 0, grabs: 0, tossed: 0, boom: 0, shock: 0, sea: 0, plates: 0 }, level: -.42, load: null, live: [], fires: 0, lean: null });
    const w = this.w = new C.World({ gravity: V(0, -G, 0), allowSleep: true }); w.broadphase = new C.SAPBroadphase(w); w.solver.iterations = 8;
    w.defaultContactMaterial.friction = .32; w.defaultContactMaterial.restitution = .08; w.defaultContactMaterial.contactEquationStiffness = 5e6; w.defaultContactMaterial.contactEquationRelaxation = 4;
    for (const f of [g.a, g.b]) {
      const s = f.c.scale, h = 3.8 * s, M = f.weight = f.mass || s * s * s, b = f.body = new C.Body({ mass: M, shape: new C.Cylinder(f.r * .82, f.r * .82, h, 9), position: V(f.x, h / 2 + .05, f.z), linearDamping: 0, allowSleep: false, collisionFilterGroup: MECH, collisionFilterMask: THING });
      b.linearFactor.set(1, 0, 1); b.angularFactor.set(0, 0, 0); b.updateMassProperties(); b.mech = f; f.was = [f.x, f.z]; f.y = 0; f.air = 0; f.dip = 0; w.addBody(b);
    }
    this[id](); if (this.weather) this.weather();
  }
  const P = World.prototype;

  /* ---- Building blocks ---- */
  P.still = function (x, y, z, w, h, d, group) { const b = new C.Body({ mass: 0, shape: new C.Box(V(w / 2, h / 2, d / 2)), position: V(x, y, z), collisionFilterGroup: group || GROUND, collisionFilterMask: group ? THING | MECH : THING }); this.w.addBody(b); return b; };
  P.thing = function (kind, o) { // o: x y z w h d ry mass, and anything the drawing needs
    const p = Object.assign({ id: ++this.n, kind, y: o.h / 2, ry: 0, dents: [], bend: 0, vx: 0, vy: 0, vz: 0, last: new Map(), born: this.t }, o); p.hp0 = p.hp && !p.mass ? p.hp : 0;
    const b = p.body = new C.Body({ mass: o.mass, shape: new C.Box(V(o.w / 2, o.h / 2, o.d / 2)), position: V(p.x, p.y + .01, p.z), collisionFilterGroup: THING, collisionFilterMask: GROUND | THING | MECH, linearDamping: .05, angularDamping: .12, sleepSpeedLimit: .35, sleepTimeLimit: .4 });
    b.quaternion.setFromAxisAngle(UP, p.ry); b.thing = p; b.addEventListener('collide', e => this.touch(p, e)); this.w.addBody(b); this.things.push(p); this.ev.push({ t: 'arena', kind: 'made', p }); if (o.asleep) b.sleep(); return p;
  };
  P.drop = function (p) { if (p.gone) return; p.gone = true; this.w.removeBody(p.body); if (p.prop) this.w.removeBody(p.prop); this.things.splice(this.things.indexOf(p), 1); this.ev.push({ t: 'arena', kind: 'lost', p }); };
  P.container = function (x, y, z, ry, paint, slam) { return this.thing('container', { x, y, z, ry, w: 5.4, h: 2.3, d: 2.3, mass: .6, soft: 1, paint, slam }); };
  P.building = function (x, z, w, d, h, paint) { const fl = Math.max(2, Math.round(h / 1.7)); return this.thing('building', { x, z, y: h / 2, w, d, h, fl, fh: h / fl, paint, mass: 0, hp: 170, wx: 0, wz: 0 }); };
  P.lever = function (x, z) { this.levers.push({ x, z, cd: 0, on: false }); };

  /* ---- The three places ---- */
  P.foundry = function () {
    const floor = new C.Body({ mass: 0, shape: new C.Cylinder(12, 12, 3, 28), position: V(0, -1.5, 0), collisionFilterGroup: GROUND, collisionFilterMask: THING }); this.w.addBody(floor); this.plating();
    this.still(-18.5, -1.5, 0, 6, 3, 6); this.still(0, -3.2, 0, 60, 2, 60);
    this.spots = [[10.5, 5, .5], [-8.5, -8, -.6], [-7, 9.5, 1.1]]; for (const [x, z, ry] of this.spots) this.ingot(x, z, ry);
    this.pool = { x: -14.6, z: 0, r: 2.35, cd: 0 }; this.lever(12.5, -5.5); this.lever(-10.5, 6); this.drum(4, -13.2); this.drum(-3.4, 13.4); this.drum(13.2, 3);
    this.load = { kind: 'ladle', x: 0, z: -4, vx: 0, vz: 0, state: 'ready', t: 9, tip: 0 };
  };
  P.ingot = function (x, z, ry, y) { return this.thing('ingot', { x, z, ry, y: y || .7, w: 3, h: 1.4, d: 1.9, mass: .9, soft: 1, slam: 1, home: [x, z, ry] }); };
  P.harbour = function () {
    this.still(0, -1.5, 0, 44, 3, 12); this.still(-6.5, -1.5, -10, 31, 3, 8); this.still(6.5, -1.5, 10, 31, 3, 8); this.still(15.5, -2, -10, 13, 2, 8); this.still(-15.5, -2, 10, 13, 2, 8);
    for (const [x, z, w, d] of [[-6.5, -13.8, 31, .4], [-21.8, -4, .4, 20], [21.8, 4, .4, 20], [6.5, 13.8, 31, .4]]) this.still(x, .45, z, w, .9, d);
    this.container(-13, 1.15, -3, .25, 2, 1); this.container(-15.5, 1.15, -10, 0, 0, 1); this.container(-9.6, 1.15, -10.1, .08, 1, 1); this.container(-12.8, 3.48, -10, .05, 3, 1);
    this.container(13.5, 1.15, 7.5, -.35, 0, 1); this.container(6.4, 1.15, 10.2, 1.45, 1, 1); this.container(16.5, 1.15, 1, 1.2, 3, 1); for (const p of this.things) p.body.sleep();
    this.lever(-19.8, 1); this.lever(9, -12); this.drum(-19.6, -8.4); this.drum(19.6, 11.8); this.drum(3.2, -12.2); this.pylon(8.2, -7.4, 1); this.pylon(-8.2, 7.4, -1); this.load = { kind: 'crane', x: 0, z: -16, tx: 0, tz: -20, vx: 0, vz: 0, state: 'away', t: 1.5, paint: 1 };
  };
  P.city = function () {
    this.still(0, -1, 0, 160, 2, 160);
    for (const [x, z, w, d, h, c] of [[-7.6, -8, 4.2, 4, 8, 0xe88f7a], [-14.2, -8.4, 4.4, 4.2, 10, 0xf0d9a8], [-14.4, -15.6, 4.2, 4, 7, 0x9fc7b4], [8.2, -8.2, 4.2, 4.2, 8.5, 0xf2b8a0], [15.4, -9, 4.2, 4.4, 10.5, 0x8fb5cf], [9.6, -15.8, 4, 4, 7, 0xe88f7a], [-9, 11, 4.6, 4.4, 3, 0xf0d9a8], [-15.4, 12.5, 4.8, 5, 3, 0xe88f7a], [15.8, 13, 5, 4.6, 3, 0x9fc7b4]]) this.building(x, z, w, d, h, c);
    this.thing('tower', { x: 9.3, z: 10.6, y: 3, w: 3, h: 6, d: 3, mass: 0, hp: 45, wx: 0, wz: 0 });
    for (const [x, z, ry, c] of [[-2.6, -13, .1, 0xd8482f], [3.4, -15.5, 3, 0x3c6fa8], [3.4, 15.5, .05, 0xf6f1e4], [-3, 14, -.2, 0x5fa777], [9, 4.4, 1.5, 0xf0d9a8], [-11, -3.6, 1.62, 0x3c6fa8]]) this.thing('car', { x, z, ry, w: 1.1, h: .95, d: 2.2, mass: .07, soft: 1, slam: 1, paint: c, asleep: 1 });
    this.tanker(12.4, -3.6, Math.PI / 2, 0xe9e4d6); this.tanker(-12.4, 6.6, -Math.PI / 2, 0xe9e4d6);
    this.tram = { state: 'wait', t: 8, dir: 1, p: null };
  };

  /* The place hurts someone: a share of their hull, and an exact amount of heat. */
  P.harm = function (f, share, heat, x, z) {
    if (this.g.over) return; const R = this.H.RULES, d = share * f.c.hull, was = f.hull; this.H.hurt(this.g, f, null, d / (f.st === 'down' ? R.downHurt : 1), x, z, heat - d / (f.st === 'down' ? R.downHurt : 1) * R.heatFromHit); this.stats.hurt = (this.stats.hurt || 0) + (was - f.hull) / f.c.hull;
  };

  /* ---- What the fight asks of the place ---- */
  P.wet = function (f) { if (this.id !== 'harbour') return false; return this.level > .1 || f.x > 9 && f.z < -6 || f.x < -9 && f.z > 6; };
  const SWIM = { quench: 1, caisson: 1 };
  P.pace = function (f) { return !this.wet(f) ? 1 : SWIM[f.key] ? 1.15 : this.level > .1 ? .8 : .6; };
    P.shove = function (f, foe) { return clamp(4.5 * (1 + foe.heat / 100) * Math.pow(f.c.scale / foe.c.scale, .7), 2, 10) * 7.2 / 15; };
  P.inLava = function (x, z) { return this.info.lava && hyp(x, z) > this.lip(x, z) && !(x < 0 && Math.abs(z) < 3); };
  P.fence = function (f) {
    if (this.info.sea) { const [x, z] = this.info.sea; f.x = clamp(f.x, -x - 3.5, x + 3.5); f.z = clamp(f.z, -z - 3.5, z + 3.5); return; }
    if (this.info.lava) { const R = hyp(f.x, f.z), m = 21 - f.r * .5; if (R > m) { f.x *= m / R; f.z *= m / R; } if (f.x < -17.2 && Math.abs(f.z) < 3) f.x = -17.2; return; }
    const mx = this.info.x - f.r * .8, mz = this.info.z - f.r * .8; f.x = clamp(f.x, -mx, mx); f.z = clamp(f.z, -mz, mz);
  };
  
  /* ---- One tick. How far each mech tried to go since the last one is the speed it wants ---- */
  P.step = function (dt) {
    this.t += dt; const { g, w } = this, two = [g.a, g.b]; this.before(dt);
    for (const f of two) {
      const b = f.body, v = b.velocity; let x = (f.x - f.was[0]) / dt, z = (f.z - f.was[1]) / dt; f.x = f.was[0]; f.z = f.was[1]; b.position.set(f.x, b.position.y, f.z); if (f.st !== 'slam') f.struck = null;
      if (f.stuck) { const dx = x - v.x, dz = z - v.z, m = hyp(dx, dz), k = 24 * dt; if (m > k) { x = v.x + dx / m * k; z = v.z + dz / m * k; } } // leaning on something: only as much force as its weight gives it
      v.set(x, 0, z); f.asked = [x, z]; f.free = Math.max(0, (f.free || 0) - dt); b.collisionFilterMask = f.carriedBy || f.air > 0 && !f.flung || f.free > 0 ? 0 : THING;
    }
    for (const p of this.things) if (p.lean && this.t - p.born < 1.7) { const o = p.body.angularVelocity, k = 1.6 * dt; if (o.length() < 3) { o.x += p.lean[0] * k; o.z += p.lean[2] * k; } } // its own weight keeps crushing the broken side
    for (const p of this.things) { const b = p.body; if (p.hp0 || p.held) continue; p.vx = b.velocity.x; p.vy = b.velocity.y; p.vz = b.velocity.z; this.soak(p, b, dt); }
    this.carrying(dt); w.step(dt);
    for (const f of two) f.on = null;
    for (const c of w.contacts) { const m = c.bi.mech ? c.bi : c.bj.mech ? c.bj : null; if (!m || !c.enabled) continue; const o = m === c.bi ? c.bj : c.bi; if (o.thing) this.meet(m.mech, o.thing, c, m === c.bi, dt); }
    for (const f of two) {
      const v = f.body.velocity, [x, z] = f.asked, off = hyp(v.x - x, v.z - z); f.stuck = !!f.on && off > .25 || !!f.stuck && !!f.on;
      f.x = f.body.position.x; f.z = f.body.position.z;
      if (f.on && off > 1) { const k = clamp((v.x * x + v.z * z) / (x * x + z * z + .01), 0, 1); f.px *= k; f.pz *= k; if (f.st === 'free') { f.vx = v.x - f.px; f.vz = v.z - f.pz; } }
      if (f.carriedBy) { this.held(f); f.was = [f.x, f.z]; f.wade = 1; f.chill = 0; continue; } this.fence(f); this.floor(f, dt); f.was = [f.x, f.z]; f.wade = this.pace(f) * this.burden(f); f.chill = (this.wet(f) ? 2 * f.c.cool : 0) + (this.twist && this.twist.cool || 0) * f.c.cool;
    }
    const q = this.todo; this.todo = []; for (const fn of q) fn();
    this.marks.length = 0; if (this.load) this[this.load.kind](this.load, dt); if (this.tram) this.trams(this.tram, dt); this.pull(dt); this.after(dt); this.tidy();
  };
  // what is under a mech's feet
  P.floor = function (f, dt) {
    f.burn = Math.max(0, (f.burn || 0) - dt);
    if (f.air > 0) { f.air = Math.max(0, f.air - dt); const k = 1 - f.air / f.airs; f.y = (f.flung ? 1.6 * f.flung : this.info.sea ? -3.2 : -1.1) * (1 - k) + Math.sin(k * Math.PI) * 2.4; if (!f.air && f.flung) this.landed(f); return; }
    const dash = f.st === 'dash';
    if (this.inLava(f.x, f.z) && !dash) {
      f.y = Math.max(-1.2, f.y - dt * 7); f.dip += dt;
      if (f.dip > .13 && !f.burn) { // thrown back by the steam under it
        const R = hyp(f.x, f.z), L = R - this.lip(f.x, f.z) + 4.2; f.px = -f.x / R * L * 7.2; f.pz = -f.z / R * L * 7.2; f.vx = f.vz = 0; f.air = f.airs = .62; f.burn = 1.1; f.dip = 0; this.stats.lava++;
        if (f.st !== 'down') { f.st = 'rest'; f.t = .62; f.act = 0; } this.ev.push({ t: 'arena', kind: 'lava', f, x: f.x, z: f.z }); this.harm(f, .05, 40, f.x * 1.1, f.z * 1.1);
      }
      return;
    }
    if (this.info.sea && this.overboard(f, dt)) return;
    f.dip = 0; const deep = this.id === 'harbour' && this.wet(f) && this.level < .1 ? -.95 : 0; f.y += clamp(deep - f.y, -dt * 6, dt * 6);
    if (this.pool) { const p = this.pool; if (p.cd <= 0 && hyp(f.x - p.x, f.z - p.z) < p.r + f.r * .4 && f.heat > 8 && f.st !== 'down') { p.cd = 20; this.H.vent(this.g, f, 25); this.ev.push({ t: 'arena', kind: 'splash', x: p.x, z: p.z, y: .3, n: 14 }); } }
    for (const q of this.puddles) {
      const near = hyp(f.x - q.x, f.z - q.z) < q.r + f.r * .3; if (!near) continue;
      if (q.kind === 'water' && !q.used.has(f)) { q.used.add(f); this.H.vent(this.g, f, 30); this.ev.push({ t: 'arena', kind: 'splash', x: f.x, z: f.z, y: .2, n: 10 }); }
      if ((q.kind === 'metal' || q.kind === 'fire') && !dash && !(q.used.get(f) > this.t)) { q.used.set(f, this.t + 1.2); this.ev.push({ t: 'arena', kind: 'sear', f, q }); this.harm(f, .03, q.kind === 'fire' ? 12 : q.fresh > 0 ? 35 : 18, q.x, q.z); }
    }
  };
  // water and lava hold things up by how much of them is under
  P.soak = function (p, b, dt) {
    const y = b.position.y, x = b.position.x, z = b.position.z; let top = null, thick = 0;
    if (this.id === 'harbour') { const out = Math.abs(x) > 22 || Math.abs(z) > 14; if (out) { top = -2.2; thick = 1.6; if (y < -1 && !p.wet) { p.wet = this.t; this.ev.push({ t: 'arena', kind: 'splash', x, z, y: -2, n: 26 }); } } else if (this.level > .1 || x > 9 && z < -6 || x < -9 && z > 6) { top = this.level; thick = 1.2; } }
    if (this.info.sea && (Math.abs(x) > this.info.sea[0] || Math.abs(z) > this.info.sea[1]) && y < -3) { top = -3.4; thick = 1.6; if (!p.wet) { p.wet = this.t; this.ev.push({ t: 'arena', kind: 'splash', x, z, y: -3.4, n: 26 }); } }
    if (this.info.lava && y < .6 && this.inLava(x, z)) { top = -.5; thick = 5; if (!p.wet) { p.wet = this.t; b.wakeUp(); this.ev.push({ t: 'arena', kind: 'splash', x, z, y: -.4, n: 18, hot: 1 }); } }
    if (top === null) return; const hh = p.h / 2, under = clamp(top - (y - hh), 0, p.h); if (!under) return; if (b.sleepState && thick < 5 && this.level < .1) return;
    b.wakeUp(); b.force.y += b.mass * G * Math.min(1.6, under / (this.info.lava ? 1.9 : .85)); const k = Math.max(0, 1 - thick * dt); b.velocity.x *= k; b.velocity.z *= k; b.velocity.y *= Math.max(0, 1 - 3 * dt); b.angularVelocity.scale(Math.max(0, 1 - 2 * dt), b.angularVelocity);
  };

  /* ---- Mechs against things ---- */
  P.meet = function (f, p, c, first, dt) {
    if (p.held) return; f.on = p; const n = first ? c.ni : c.ni.scale(-1), at = c.bi.position.vadd(c.ri), heavy = f.weight, run = Math.max(0, f.asked[0] * n.x + f.asked[1] * n.z); // n points from the mech to the thing
    if (Math.abs(n.y) > .8) return; if (f.flung) { if (run > 6) this.crash(f, p, run, n, at); return; }
    if (f.st === 'slam' && !f.struck) { this.smash(f, p, at); return; }
    if (p.fall && (f.x - p.x) * p.fall[0] + (f.z - p.z) * p.fall[1] > 0) { // a building coming down on it: nobody holds one of those up for long
      p.lay = (p.lay || 0) + dt; if (p.lay > .3) { const at = p.body.position; this.todo.push(() => { if (p.gone) return; this.shatter(p); if (f.safe <= 0) { this.stats.hits.upper = (this.stats.hits.upper || 0) + 1; this.ev.push({ t: 'arena', kind: 'struck', f, p, v: 9 }); f.px += p.fall[0] * 14; f.pz += p.fall[1] * 14; this.harm(f, HURT.upper, 14, at.x, at.z); } }); } }
    if (p.hp0) { const J = heavy * run; if (J > 9) this.strike(p, J * 1.6 * dt * 20, n.x, n.z, at.y, 'push', J); }
    else if (p.soft && heavy * run > 12 && !(p.trod > this.t)) { p.trod = this.t + .3; this.dent(p, at, n, Math.min(9, heavy * run * .3), 1); } // a giant wading through crates crushes them
  };
  /* A slam passes on the mech's momentum, so heavy mechs throw heavy things and small ones only light things. */
  P.smash = function (f, p, at) {
    const [dx, dz] = this.H.dir(f.act), M = f.weight, m = p.body.mass; f.struck = p;
    this.ev.push({ t: 'arena', kind: 'smash', f, p, x: at.x, y: at.y, z: at.z });
    if (p.hp0) { const J = M * f.c.slam.speed; this.strike(p, 60 + J * 5, dx, dz, at.y, 'push', J); }
    else {
      const v = 25 * Math.min(1, 1.6 * M / (M + m)), b = p.body; b.wakeUp(); p.by = f; p.fast = this.t; f.free = .2;
      b.applyImpulse(V((dx * v - b.velocity.x) * m, v * .13 * m, (dz * v - b.velocity.z) * m), V((at.x - b.position.x) * .25, -.1, (at.z - b.position.z) * .25)); if (p.soft) this.dent(p, at, V(dx, 0, dz), 5 + v * .28, 1);
    }
    if (m === 0 || m > M * .12) { f.st = 'rest'; f.t = .22; f.vx = f.vz = 0; }
  };
  // a thing hitting a mech: the thing's own speed towards it decides the damage, its momentum decides the push
  P.hitMech = function (p, f, n, at) {
    if (!p.body.mass) return;
    if (p.held) return; const v = -(p.vx * n.x + p.vy * n.y + p.vz * n.z), was = p.last.get(f) || -9; if (v < 4 || this.t - was < .7 || p.by === f && this.t - p.fast < (p.hurl ? .6 : .25)) return; p.last.set(f, this.t);
    if (f.safe > 0) { if (!f.perfect) { f.perfect = true; f.stat.perfects++; this.H.vent(this.g, f, f.c.dash.vent); } return; }
    const share = (HURT[p.kind] || .05) * clamp(v / 15, .25, 1) * (p.hurl && this.t - p.fast < 3 ? .8 : 1), m = p.body.mass, k = Math.min(9, v * m / (m + f.weight) * 1.3) * 7.2 * .4, L = hyp(p.vx, p.vz) || 1; f.px += p.vx / L * k; f.pz += p.vz / L * k; this.stats.hits[p.kind] = (this.stats.hits[p.kind] || 0) + 1; if (p.hurl && p.by && p.by !== f && this.t - p.fast < 3) { p.hurl = false; this.stats.thrown++; this.H.vent(this.g, p.by, 14); }
    if (p.vy < -7 && p.kind === 'container' && f.st !== 'down') { f.st = 'rest'; f.t = Math.max(f.t, clamp(1.5 * m / Math.pow(f.weight, .4) * 1.4, .4, 1.5)); this.ev.push({ t: 'arena', kind: 'pinned', f }); }
    this.ev.push({ t: 'arena', kind: 'struck', f, p, v }); this.harm(f, share, share * 90 + (p.kind === 'ingot' ? 15 : 0), at.x, at.z);
  };

  /* ---- Things against everything ---- */
  P.touch = function (p, e) {
    if (p.held) return; const c = e.contact, first = c.bi === p.body, n = first ? c.ni : c.ni.scale(-1), at = c.bi.position.vadd(c.ri), v = Math.abs(c.getImpactVelocityAlongNormal()), o = e.body; // n points out of p
    if (o.mech && p.boom && p.fast > this.t - 3 && p.by !== o.mech && v > 5) this.todo.push(() => this.blast(p));
    if (o.mech) { this.todo.push(() => { if (!p.gone) this.hitMech(p, o.mech, n.scale(-1), at); }); if (p.soft && v > 5) this.todo.push(() => this.dent(p, at, n.scale(-1), v, o.mass / (o.mass + p.body.mass))); return; }
    if (v < 2 || !p.body.mass && !(o.mass > 0)) return;
    if (p.body.mass) this.ev.push({ t: 'arena', kind: 'thud', p, v, x: at.x, y: at.y, z: at.z, m: p.body.mass });
    if (p.soft && v > 5) this.todo.push(() => this.dent(p, at, n.scale(-1), v, o.mass ? o.mass / (o.mass + p.body.mass) : .8));
    if (p.kind === 'upper' && o !== p.prop) { const up = p.body.quaternion.vmult(UP).y; if (up < .82 && v > 2.2 || v > 11) this.todo.push(() => this.shatter(p)); }
    if (p.boom && (v > (p.fast > this.t - 3 ? 5 : 9))) this.todo.push(() => this.blast(p));
    if (p.kind === 'tank' && o !== p.prop && v > 4) this.todo.push(() => this.burst(p));
    if (p.hp0 && p.kind !== 'stump' && o.thing && o.mass > .05) { const J = o.mass * v; if (J > 1.2) this.todo.push(() => this.strike(p, J * 16, -n.x, -n.z, at.y, 'push', J)); } // so one building can bring down the next
  };
  /* Sheet metal folds where it is hit and stays folded. The box that collides folds with it. */
  P.dent = function (p, at, dir, v, give) {
    if (p.gone || p.dents.length > 26) return; const depth = Math.min(p.kind === 'ingot' ? .22 : p.h * .3, (v - 2) * .042 * give * (p.kind === 'ingot' ? .5 : 1)); if (depth < .03) return;
    const a = p.body.pointToLocalFrame(at), d = p.body.vectorToLocalFrame(dir), q = { x: a.x, y: a.y, z: a.z, dx: d.x, dy: d.y, dz: d.z, depth, r: .9 + depth * 2.2 }; p.dents.push(q);
    if (p.kind === 'container' && v > 8 && Math.abs(d.x) < .6 && Math.abs(a.x) < p.w * .42) {
      const side = Math.abs(d.z) >= Math.abs(d.y) ? 'z' : 'y', s = Math.sign(side === 'z' ? d.z : d.y), add = Math.min(.42, (v - 7) * .035 * give);
      if (!p.bend) { p.axis = side; p.fold = s; p.at = clamp(a.x, -1.4, 1.4); this.stats.bent++; } if (p.axis === side) { p.bend = clamp(p.bend + add * (s === p.fold ? 1 : -1), 0, .95); this.refit(p); }
    }
    this.ev.push({ t: 'arena', kind: 'dent', p, x: at.x, y: at.y, z: at.z, v });
  };
  P.refit = function (p) {
    const b = p.body, k = Math.min(.25, p.dents.reduce((s, q) => s + q.depth, 0) * .05), hy = p.h / 2 * (1 - k), hz = p.d / 2 * (1 - k), hx = p.w / 2; while (b.shapes.length) b.removeShape(b.shapes[0]);
    for (const s of [-1, 1]) { const len = (hx - s * p.at) / 2, a = p.bend / 2 * s * p.fold, ax = p.axis === 'z' ? V(0, 1, 0) : V(0, 0, 1), q = new C.Quaternion().setFromAxisAngle(ax, p.axis === 'z' ? a : -a); const o = q.vmult(V(s * len, 0, 0)); o.x += p.at; b.addShape(new C.Box(V(len, hy, hz)), o, q); }
    b.updateMassProperties(); b.updateBoundingRadius(); b.aabbNeedsUpdate = true; b.wakeUp();
  };

  /* ---- Buildings. Knock out one side of the ground floor and the rest tips over that way, because nothing holds it up ---- */
  P.strike = function (p, hurt, dx, dz, y, how, J) {
    if (p.gone) return; if (p.kind === 'stump') return this.raze(p, hurt, dx, dz, how); const k = how === 'shot' ? -1 : 1; p.wx += dx * k * hurt; p.wz += dz * k * hurt; p.hp -= hurt; this.ev.push({ t: 'arena', kind: 'crack', p, how, hurt }); if (p.hp > 0) return;
    if (p.kind === 'pylon') return this.snap(p, dx * k, dz * k); if (p.kind === 'tower') return this.fell(p); const g = this, alongX = Math.abs(p.wx) * p.d >= Math.abs(p.wz) * p.w, s = Math.sign(alongX ? p.wx : p.wz) || 1;
    const c = clamp(Math.floor(y / p.fh), 1, p.fl - 1), low = c * p.fh, H = p.h - low; this.drop(p); this.stats.fell++;
    const sx = alongX ? -s * p.w / 4 : 0, sz = alongX ? 0 : -s * p.d / 4, stump = this.thing('stump', { x: p.x + sx, z: p.z + sz, y: low / 2, w: alongX ? p.w / 2 - .12 : p.w, d: alongX ? p.d : p.d / 2 - .12, h: low, mass: 0, hp: 80, of: p, c, alongX, s });
    const up = this.thing('upper', { x: p.x, z: p.z, y: low + H / 2, w: p.w * .99, d: p.d * .99, h: H, mass: p.w * p.d * H * .02, of: p, c }); up.body.allowSleep = false; up.fall = alongX ? [s, 0] : [0, s]; up.lean = alongX ? [0, 0, -s] : [s, 0, 0];
    { const b = stump.body, W = stump.w / 2, D = stump.d / 2; b.removeShape(b.shapes[0]); b.addShape(new C.Box(alongX ? V(W * .55, low / 2, D) : V(W, low / 2, D * .55)), alongX ? V(-s * W * .45, 0, 0) : V(0, 0, -s * D * .45)); b.updateBoundingRadius(); b.aabbNeedsUpdate = true; } // what still stands is cracked, so only its outer half bears weight
    const push = how === 'shot' ? .12 : clamp((J || 5) * .05, .15, .9), om = up.body.angularVelocity; if (alongX) om.z = -s * push; else om.x = s * push; up.body.velocity.set(alongX ? s * push * H * .5 : 0, 0, alongX ? 0 : s * push * H * .5);
    for (let j = 0; j < c && j < 2; j++) for (const i of [0, 1]) { const ix = alongX ? (s > 0 ? 1 : 0) : i, iz = alongX ? i : (s > 0 ? 1 : 0); this.chunk(p, ix, j, iz, V((alongX ? s : 0) * (5 + g.g.rnd() * 3), 0, (alongX ? 0 : s) * (5 + g.g.rnd() * 3)), null, null, null, .42); }
    this.ev.push({ t: 'arena', kind: 'topple', p, x: p.x, z: p.z, s, alongX }); if (H / (alongX ? p.w : p.d) < .9) this.todo.push(() => this.shatter(up)); // too squat to tip: it just comes down
  };
  P.raze = function (p, hurt, dx, dz, how) { // the broken ground floor that is left: a few more hits and it is rubble too
    p.hp -= hurt; this.ev.push({ t: 'arena', kind: 'crack', p, how, hurt }); if (p.hp > 0) return; const b = p.of, r = this.g.rnd; this.drop(p);
    for (let j = 0; j < p.c && j < 2; j++) for (const i of [0, 1]) { const side = p.s > 0 ? 0 : 1; this.chunk(b, p.alongX ? side : i, j, p.alongX ? i : side, V(dx * (4 + r() * 3), 1, dz * (4 + r() * 3)), null, null, null, .42); }
    this.ev.push({ t: 'arena', kind: 'shatter', p, x: p.x, y: p.h / 2, z: p.z, size: p.w * p.h });
  };
  P.chunk = function (p, ix, j, iz, v, om, pos, q, k) {
    k = k || .9; const w = p.w / 2, d = p.d / 2, c = this.thing('chunk', { x: p.x + (ix - .5) * w, z: p.z + (iz - .5) * d, y: (j + .5) * p.fh * (k < .9 ? .5 : 1), w: w * k, h: p.fh * k, d: d * k, k, mass: w * d * p.fh * .02, of: p, cell: [ix, j, iz], slam: 1 }), b = c.body;
    if (pos) { b.position.copy(pos); b.quaternion.copy(q); } if (v) b.velocity.copy(v); if (om) b.angularVelocity.copy(om); return c;
  };
  P.shatter = function (u) {
    if (u.gone) return; const p = u.of, b = u.body, q = b.quaternion.clone(), r = this.g.rnd, low = u.c * p.fh; this.drop(u);
    for (let j = u.c; j < p.fl; j++) for (const ix of [0, 1]) for (const iz of [0, 1]) {
      const l = q.vmult(V((ix - .5) * p.w / 2, (j + .5) * p.fh - low - u.h / 2, (iz - .5) * p.d / 2)), v = b.velocity.vadd(b.angularVelocity.cross(l)); v.x += (r() - .5) * 2; v.y += r() * 1.5; v.z += (r() - .5) * 2;
      const at = b.position.vadd(l); at.y = Math.max(at.y, p.fh * .3); this.chunk(p, ix, j, iz, v, V(b.angularVelocity.x + (r() - .5) * 2, b.angularVelocity.y + (r() - .5) * 2, b.angularVelocity.z + (r() - .5) * 2), at, q);
    }
    this.ev.push({ t: 'arena', kind: 'shatter', p, x: b.position.x, y: b.position.y, z: b.position.z, size: p.w * u.h });
  };
  P.fell = function (p) { // the water tower: the legs on the hit side go first
    const L = hyp(p.wx, p.wz) || 1, dx = p.wx / L, dz = p.wz / L; this.drop(p);
    const t = this.thing('tank', { x: p.x, z: p.z, y: 4.7, w: 3, h: 2.6, d: 3, mass: 1.6, soft: 1 }); t.prop = this.still(p.x - dx * .9, 1.7, p.z - dz * .9, .5, 3.4, .5, THING); t.pole = { x: p.x, z: p.z, dx, dz }; t.body.angularVelocity.set(dz * .5, 0, -dx * .5); this.ev.push({ t: 'arena', kind: 'topple', p, x: p.x, z: p.z });
  };
  P.burst = function (p) { if (p.gone || p.spilt) return; p.spilt = true; const { x, z } = p.body.position; if (p.prop) { this.w.removeBody(p.prop); p.prop = null; } this.puddles.push({ kind: 'water', x, z, r: 4.2, t: 14, max: 14, used: new Set() }); p.body.mass = .3; p.body.updateMassProperties(); this.ev.push({ t: 'arena', kind: 'splash', x, z, y: .5, n: 60 }); };

  /* ---- Shots stop at whatever they hit, and push it ---- */
  P.shot = function (s) {
    if (s.jet || s.y > 6) return false; const foe = s.by === this.g.a ? this.g.b : this.g.a, sp = hyp(s.vx, s.vz), k = Math.min(1, (s.max - s.life) * sp / Math.max(1, s.way - s.by.r)), y = 1.4 * (s.by.c.scale * (1 - k) + foe.c.scale * k), at = V(s.x, y, s.z);
    for (const l of this.levers) if (hyp(l.x - s.x, l.z - s.z) < .7 + s.r) { this.yank(l, s.by); return true; }
    for (const p of this.things) {
      if (p.held === s.by) continue; const b = p.body, R = hyp(p.w, p.h, p.d) / 2 + s.r; if (Math.abs(b.position.x - s.x) > R || Math.abs(b.position.z - s.z) > R || p.kind === 'tower' && y > 3.6 && y < 3.7) continue;
      const l = b.pointToLocalFrame(at); if (Math.abs(l.x) > p.w / 2 + s.r * .5 || Math.abs(l.y) > p.h / 2 + s.r * .5 || Math.abs(l.z) > p.d / 2 + s.r * .5) continue;
      const dx = s.vx / sp, dz = s.vz / sp; this.ev.push({ t: 'arena', kind: 'ping', p, x: s.x, y, z: s.z, d: s.dmg });
      if (p.hp0) this.strike(p, s.dmg * .8, dx, dz, y, 'shot');
      else if (p.held) this.guard(p, s, at, dx, dz);
      else if (p.boom) { p.hp -= s.dmg; if (p.hp <= 0) this.todo.push(() => this.blast(p, s.by)); }
      else if (b.mass) { b.wakeUp(); b.applyImpulse(V(dx * s.dmg * .012, 0, dz * s.dmg * .012), at.vsub(b.position)); if (p.soft) { p.sore = (p.sore || 0) + s.dmg; if (p.sore > 25) { this.dent(p, at, V(dx, 0, dz), 3 + p.sore * .09, 1); p.sore = 0; } } }
      return true;
    }
    return false;
  };

  /* ---- Overhead: a crane and a ladle. Both hunt whoever is hotter ---- */
  P.hot = function () { const { a, b } = this.g; return a.heat >= b.heat ? a : b; };
  P.yank = function (l, f) { if (l.cd > 0 || !this.load || this.load.state !== 'ready') return; l.cd = 1; this.load.by = f; this.load.now = true; this.ev.push({ t: 'arena', kind: 'lever', f, l }); };
  P.pull = function (dt) { if (this.load) for (const l of this.levers) { l.cd = Math.max(0, l.cd - dt); l.on = this.load.state === 'ready'; for (const f of [this.g.a, this.g.b]) if (hyp(f.x - l.x, f.z - l.z) < f.r + .8 && f.st !== 'down') this.yank(l, f); } };
  P.crane = function (l, dt) {
    const L = 7; l.t -= dt; // the load is a pendulum: the trolley moves, and the load swings after it
    const h = this.hot(), aim = l.state === 'ready' ? [clamp(h.x, -18, 18), clamp(h.z, -11, 11)] : [0, -22], dx = aim[0] - l.tx, dz = aim[1] - l.tz, d = hyp(dx, dz), v = Math.min(l.state === 'ready' ? 5 : 11, d * 2); if (d > .01) { l.tx += dx / d * v * dt; l.tz += dz / d * v * dt; }
    if (l.state !== 'ready') { l.x = l.tx; l.z = l.tz; l.vx = l.vz = 0; if (l.state === 'away' && l.t <= 0) { l.state = 'ready'; l.t = 12; l.paint = (l.paint + 1) % 4; l.now = false; } return; }
    l.vx += (-G / L * (l.x - l.tx) - l.vx * .35) * dt; l.vz += (-G / L * (l.z - l.tz) - l.vz * .35) * dt; l.x += l.vx * dt; l.z += l.vz * dt;
    const fall = Math.sqrt(2 * 11.4 / G), px = l.x + l.vx * fall, pz = l.z + l.vz * fall, over = l.z > -13; if (over) this.marks.push({ x: px, z: pz, w: 6, d: 3, near: l.t < 1.5 });
    if (over && (l.now || l.t <= 0 && hyp(px - h.x, pz - h.z) < 2.5 || l.t < -4)) { const p = this.container(l.x, 12.6, l.z, 0, l.paint, 1); p.body.velocity.set(l.vx, 0, l.vz); p.by = null; p.falling = [px, pz]; l.state = 'away'; l.t = 9; this.ev.push({ t: 'arena', kind: 'release', x: l.x, z: l.z }); }
    else if (!over) l.now = false;
  };
  P.ladle = function (l, dt) {
    const h = this.hot(); l.t -= dt; if (l.state === 'ready') { const R = hyp(h.x, h.z), k = R > 12.5 ? 12.5 / R : 1, dx = h.x * k - l.x, dz = h.z * k - l.z, d = hyp(dx, dz), v = Math.min(4.2, d * 2); if (d > .01) { l.x += dx / d * v * dt; l.z += dz / d * v * dt; } this.marks.push({ x: l.x, z: l.z, r: 3, near: l.t < 1.2 }); if (l.now || l.t <= 0 && d < 2.5 || l.t < -4) { l.state = 'tip'; l.t = .75; l.now = false; this.ev.push({ t: 'arena', kind: 'tip', x: l.x, z: l.z }); } }
    else if (l.state === 'tip') { l.tip = 1 - Math.max(0, l.t) / .75; this.marks.push({ x: l.x, z: l.z, r: 3, near: true }); if (l.t <= 0) { l.state = 'pour'; l.t = 1; this.puddles.push({ kind: 'metal', x: l.x, z: l.z, r: 3, t: 6, max: 6, fresh: 1, used: new Map() }); this.ev.push({ t: 'arena', kind: 'pour', x: l.x, z: l.z }); } }
    else if (l.state === 'pour') { if (l.t <= 0) { l.state = 'refill'; l.t = 5; } }
    else { l.tip = Math.max(0, l.tip - dt * 1.5); if (l.t <= 0) { l.state = 'ready'; l.t = 6; } }
    this.pool.cd = Math.max(0, this.pool.cd - dt);
    if (this.spots) for (const s of this.spots) if (!this.things.some(p => p.kind === 'ingot' && p.home[0] === s[0])) { s.wait = (s.wait || 0) + dt; if (s.wait > 8) this.marks.push({ x: s[0], z: s[1], w: 3.4, d: 2.3, near: true }); if (s.wait > 10) { s.wait = 0; this.ingot(s[0], s[1], s[2], 13); } }
  };
  /* ---- The tram: 5 times a scale 1 mech, on rails, with a motor that can only push so hard ---- */
  P.trams = function (t, dt) {
    t.t -= dt; if (t.state === 'wait') { if (t.t < 2.2) { this.lane = true; if (!t.rang) { t.rang = true; this.ev.push({ t: 'arena', kind: 'bell', dir: t.dir }); } } if (t.t <= 0) { t.state = 'run'; t.slow = 0; const p = t.p = this.thing('tram', { x: -t.dir * 40, z: 1, y: 1.65, w: 17.6, h: 3.2, d: 2.4, mass: 5, soft: 1, dir: t.dir }); p.body.linearFactor.set(1, 0, 0); p.body.angularFactor.set(0, 0, 0); p.body.updateMassProperties(); p.body.allowSleep = false; p.body.velocity.x = t.dir * 17; } return; }
    const b = t.p.body, v = b.velocity.x * t.dir; if (t.state === 'run') {
      b.velocity.x += t.dir * clamp(17 - v, 0, 30 * dt); t.slow = v < 3 ? t.slow + dt : 0; for (const f of [this.g.a, this.g.b]) if (f.on === t.p && Math.abs(f.x) > this.info.x - f.r - 1.4) f.pz += (f.z >= 1 ? 1 : -1) * 6;
      if (b.position.x * t.dir > 42) { this.drop(t.p); this.lane = false; t.state = 'wait'; t.t = 13; t.dir *= -1; t.rang = false; }
      else if (t.slow > 2.2) { t.state = 'wreck'; this.lane = false; b.mass = 0; b.type = C.Body.STATIC; b.velocity.setZero(); b.updateMassProperties(); this.ev.push({ t: 'arena', kind: 'derail', p: t.p }); }
    }
  };
  P.tidy = function () {
    for (const q of this.puddles) { q.t -= 1 / 60; q.fresh -= 1 / 60; } if (this.puddles.length) this.puddles = this.puddles.filter(q => q.t > 0);
    if (this.id === 'harbour') { const was = this.level; if (this.t > 30) { this.level = Math.min(.42, this.level + .14 / 60); if (was < .1 && this.level >= .1) this.ev.push({ t: 'arena', kind: 'tide' }); } }
    for (const p of [...this.things]) { const y = p.body.position.y; if (y < -7 || p.wet && (this.info.lava ? this.t - p.wet > 2.6 : y < (this.info.sea ? -3 : -1) && this.t - p.wet > 5) || !isFinite(y)) this.drop(p); if (p.kind === 'tank' && p.prop && this.t - p.born > .9) { this.w.removeBody(p.prop); p.prop = null; } if (p.kind === 'upper' && this.t - p.born > 6 && p.body.velocity.length() < .3) this.shatter(p); }
    const few = (k, n) => { const l = this.things.filter(p => p.kind === k); for (let i = 0; i < l.length - n; i++) this.drop(l[i]); }; few('chunk', 64); few('container', 11); if (this.id !== 'foundry') few('drum', 5);
  };

  /* ---- How a computer mech minds the place. sharp: 0 careless .. 1 uses everything ---- */
  P.mind = function (me, foe, i, sharp) {
    if (me.st === 'down') return i; if (this.plot(me, foe, i, sharp)) return i; const turn = (x, z, k) => { const m = hyp(x, z) || 1; i.mx = i.mx * (1 - k) + x / m * k; i.mz = i.mz * (1 - k) + z / m * k; }, d = hyp(me.x - foe.x, me.z - foe.z) - me.r - foe.r, calm = me.st === 'free' && !i.dash;
    const lev = calm && sharp > .3 && this.load && this.load.state === 'ready' && this.marks.length ? this.marks[0] : null;
    if (lev && hyp(lev.x - foe.x, lev.z - foe.z) < 2.6 + foe.r * .5) { const l = this.levers.reduce((a, b) => hyp(a.x - me.x, a.z - me.z) < hyp(b.x - me.x, b.z - me.z) ? a : b), q = hyp(l.x - me.x, l.z - me.z); if (q < 5 + sharp * 5) turn(l.x - me.x, l.z - me.z, .9); }
    else if (calm && me.heat > 62 && foe.st !== 'down') { let q = null; if (this.pool && !this.pool.cd) q = this.pool; if (this.id === 'harbour' && !this.wet(me) && !this.live.length) q = me.x > 0 ? { x: 15, z: -9 } : { x: -15, z: 9 }; if (q && hyp(q.x - me.x, q.z - me.z) < 14 * (.4 + sharp)) turn(q.x - me.x, q.z - me.z, .75); }
    if (this.info.sea) { const e = this.edges(foe.x, foe.z).sort((a, b) => a.d - b.d)[0], out = ((foe.x - me.x) * e.nx + (foe.z - me.z) * e.nz) / (hyp(foe.x - me.x, foe.z - me.z) || 1); if (calm && d < 4.5 && !me.tired && e.d < 6 && out > .6 && me.heat < 85 && this.g.rnd() < .05 * sharp) i.slam = true; }
    if (this.info.lava) { // a slam is worth more with the lava behind them
      const R = hyp(foe.x, foe.z), out = (foe.x * (foe.x - me.x) + foe.z * (foe.z - me.z)) / (R * (hyp(foe.x - me.x, foe.z - me.z) || 1)); if (calm && d < 4.5 && !me.tired && R > 9 && out > .6 && me.heat < 85 && this.g.rnd() < .05 * sharp) i.slam = true; if (calm && d > 2 && d < 9 && R > 6 && sharp > .5 && out < .6) turn(foe.x * .4 - me.x, foe.z * .4 - me.z, .3 * sharp);
    }
    for (const m of this.marks) { const dx = me.x - m.x, dz = me.z - m.z, q = hyp(dx, dz), r = (m.r || 2.8) + me.r + .3; if (q < r && (m.near || sharp > .6) && !(lev && q > r - .6)) turn(dx || .1, dz, .85); }
    for (const q of this.puddles) if (q.kind === 'metal') { const dx = me.x - q.x, dz = me.z - q.z; if (hyp(dx, dz) < q.r + me.r) turn(dx || .1, dz, .9); }
    if (this.lane && Math.abs(me.z - 1) < 1.3 + me.r) turn(0, me.z >= 1 ? 1 : -1, .9);
    if (me.on && calm && me.on.body.mass === 0) { me.side = me.side || (this.g.rnd() < .5 ? 1 : -1); const x = i.mx; i.mx = x * .3 - i.mz * me.side; i.mz = i.mz * .3 + x * me.side; if (this.g.rnd() < .03) { me.side *= -1; if (!me.tired && me.heat < 70) i.slam = true; } } // round it, or through it
    for (const e of this.edges(me.x, me.z)) { const o = i.mx * e.nx + i.mz * e.nz; if (i.dash && e.d - (o > 0 ? 7 : 0) < 0 && o > .15) { i.mx -= 1.7 * o * e.nx; i.mz -= 1.7 * o * e.nz; } if (e.d < 1.6 + me.r * .3 && o > -.3) { i.mx -= (o + .5) * e.nx; i.mz -= (o + .5) * e.nz; } }
    return i;
  };

  const make = (id, note, radius) => ({ name: INFO[id].name, note, radius, create: (g, H) => new World(g, id, H), step: (g, dt) => g.field.step(dt), bound() {}, act: (g, f, foe, i, dt) => g.field.act(f, foe, i, dt), shot: (g, s) => g.field.shot(s), shove: (g, by, foe) => g.field.shove(by, foe),
    steer: (g, f, foe, i) => { g.field.mind(f, foe, i, f === g.a ? .6 : g.level.name === 'Easy' ? .25 : g.level.name === 'Hard' ? 1 : .6); } });
  root.Arenas = { foundry: make('foundry', 'Lava, a pouring ladle, a floor that falls', 23), harbour: make('harbour', 'Drop the crane load, cool off in the water', 27), city: make('city', 'Knock buildings down on each other', 28.5), rig: make('rig', 'The deck leans to the heavier side', 27) };
  root.Arenas.foundry.radius = 23; root.ArenaWorld = { World, INFO, HURT, PAINT, C, G, V };
})(SCOPE);
/* Living arenas, part two: grab and throw, explosions, live water, a floor that falls apart, a twist each fight, and the oil rig. Rules only. */
(function (root) {
  'use strict';
  const { World, C, G, V } = root.ArenaWorld, P = World.prototype, UP = V(0, 1, 0), THING = 2, MECH = 4, GROUND = 1, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const LOCAL = V(), DYN = C.Body.DYNAMIC, KIN = C.Body.KINEMATIC;

  /* ---- Grab and throw. F.near(f), F.grab(f), F.hurl(f, angle) and F.letgo(f) also work for vehicle forms ---- */
  const isMech = o => !!(o && o.c && o.c.scale), weigh = o => isMech(o) ? o.weight : o.body.mass;
  P.other = function (f) { return f === this.g.a ? this.g.b : this.g.a; };
  P.near = function (f) {
    if (f.carry || f.carriedBy || f.arms > this.t) return null; let best = null, low = 9; const fx = Math.sin(f.face), fz = Math.cos(f.face), foe = this.other(f), M = f.weight;
    const rate = (dx, dz, gap) => gap + (1 - (dx * fx + dz * fz) / (hyp(dx, dz) || 1)) * .9;
    for (const p of this.things) {
      if (p.held || p.hp0 || p.kind === 'upper' || p.kind === 'tram' || p.wet || !(p.body.mass > 0) || p.body.mass > M * 1.3) continue; const b = p.body.position; if (Math.abs(b.x - f.x) > 6 + f.r || Math.abs(b.z - f.z) > 6 + f.r || b.y > 2.4 * f.c.scale + 1.5) continue;
      p.body.pointToLocalFrame(V(f.x, b.y, f.z), LOCAL); const gap = hyp(Math.max(0, Math.abs(LOCAL.x) - p.w / 2), Math.max(0, Math.abs(LOCAL.z) - p.d / 2)) - f.r; if (gap > 1.3) continue; const s = rate(b.x - f.x, b.z - f.z, gap); if (s < low) { low = s; best = p; }
    }
    const gap = hyp(foe.x - f.x, foe.z - f.z) - f.r - foe.r; if (M >= foe.weight * 2 && gap < 1.2 && !(f.grabcd > 0) && foe.safe <= 0 && !foe.air && foe.st !== 'form' && foe.st !== 'dash' && !foe.carriedBy) { const s = rate(foe.x - f.x, foe.z - f.z, gap) - .6; if (s < low) best = foe; }
    return best;
  };
  P.grab = function (f, what) {
    const p = what || this.near(f); if (!p) return false; f.carry = p; f.since = this.t; this.stats.grabs++;
    if (isMech(p)) { if (p.carry) this.letgo(p); p.carriedBy = f; p.caught = this.t; p.vx = p.vz = p.px = p.pz = 0; f.from = [p.x, p.y, p.z]; }
    else { const b = p.body; p.held = f; p.taken = 0; b.type = KIN; b.collisionFilterMask = THING; b.velocity.setZero(); b.angularVelocity.setZero(); b.wakeUp(); b.allowSleep = false; f.from = [b.position.x, b.position.y, b.position.z]; p.turn0 = b.quaternion.clone(); }
    this.ev.push({ t: 'arena', kind: 'grab', f, p }); return true;
  };
  const loose = (w, p) => { const b = p.body; p.held = null; b.type = DYN; b.collisionFilterMask = GROUND | THING | MECH; b.allowSleep = true; b.updateMassProperties(); b.wakeUp(); };
  P.letgo = function (f) {
    const p = f.carry; if (!p) return; f.carry = null; if (isMech(p)) { p.carriedBy = null; if (p.st === 'rest') p.t = Math.min(p.t, .1); p.was = [p.x, p.z]; } else if (!p.gone) { loose(this, p); f.free = .2; }
  };
  P.hurl = function (f, a) {
    const p = f.carry; if (!p) return false; const M = f.weight, m = weigh(p), foe = this.other(f), H = this.H; f.carry = null; f.face = a;
    if (isMech(p)) {
      const L = clamp(9 * Math.pow(M / m, .22), 9, 14), dx = Math.sin(a), dz = Math.cos(a); p.carriedBy = null; p.px = dx * L * 7.2; p.pz = dz * L * 7.2; p.vx = p.vz = 0; p.air = p.airs = .62; p.flung = Math.max(.2, p.y / 1.6); p.by = f; if (p.st !== 'down') { p.st = 'rest'; p.t = .95; } p.was = [p.x, p.z]; f.grabcd = 6; this.stats.tossed++;
    } else {
      loose(this, p); const b = p.body, v = clamp(30 * Math.min(1, 1.5 * M / (M + m)), 15, 30), lead = hyp(foe.x - b.position.x, foe.z - b.position.z) / v, tx = foe.x + foe.vx * lead * .7, tz = foe.z + foe.vz * lead * .7, at = Math.atan2(tx - b.position.x, tz - b.position.z), good = Math.abs(wrap(at - a)) < .45 && !foe.carriedBy; if (good) a = at;
      const D = good ? hyp(tx - b.position.x, tz - b.position.z) : 14, T = Math.max(D, 2) / v, vy = clamp(((good ? 1.5 * foe.c.scale : .5) - b.position.y + .5 * G * T * T) / T, -8, 9);
      b.velocity.set(Math.sin(a) * v, vy, Math.cos(a) * v); const spin = 3 / (.5 + p.w * .3); b.angularVelocity.set(Math.cos(a) * spin, 0, -Math.sin(a) * spin); p.by = f; p.fast = this.t; p.hurl = true; p.last.clear(); f.free = .25; f.arms = this.t + 1.6;
    }
    H.warm(this.g, f, 3 + 7 * Math.min(1, m / M)); if (f.st === 'free') { f.st = 'rest'; f.t = .2; } this.ev.push({ t: 'arena', kind: 'hurl', f, p, a }); return true;
  };
  P.burden = function (f) { return f.carry ? 1 - .42 * Math.min(1, weigh(f.carry) / f.weight) : 1; };
  // what the grab button does in robot form, and what a caught mech can do
  P.act = function (f, foe, i, dt) {
    f.grabcd = Math.max(0, (f.grabcd || 0) - dt); let press = !!i.grab && !f.pressed; f.pressed = !!i.grab; f.later = press ? .6 : Math.max(0, (f.later || 0) - dt); if (f.later && f.st === 'free' && !f.carriedBy) press = true; // a press while busy waits for the mech to be free
    if (f.carriedBy) { if (i.dash && this.t - f.caught > .4) { const by = f.carriedBy, d = this.H.dist(f, by) || 1; this.letgo(by); f.px = (f.x - by.x) / d * 26; f.pz = (f.z - by.z) / d * 26; f.safe = .25; f.perfect = false; f.st = 'free'; by.st = 'rest'; by.t = .35; by.grabcd = 6; this.ev.push({ t: 'arena', kind: 'slip', f }); } i.mx = i.mz = 0; i.gun = i.lance = i.fan = i.slam = i.dash = false; return; }
    if (f.st === 'form') return;
    if (f.carry) {
      if (isMech(f.carry) && hyp(i.mx, i.mz) > .4 && Math.abs(wrap(i.aim - this.H.to(f, foe))) < .06) i.aim = Math.atan2(i.mx, i.mz); // on a phone the stick turns whoever is held
      if ((press || i.slam) && f.st === 'free' && this.t - f.since > .2) { f.later = 0; this.hurl(f, i.aim); } i.gun = i.lance = i.fan = i.slam = false;
    } else if (press && f.st === 'free' && (f.later = 0, !this.grab(f))) this.ev.push({ t: 'arena', kind: 'miss', f });
  };
  P.before = function (dt) {
    for (const f of [this.g.a, this.g.b]) { const c = f.carry; if (isMech(c) && c.was) { f.x += c.x - c.was[0]; f.z += c.z - c.was[1]; c.x = c.was[0]; c.z = c.was[1]; } } // two mechs in one place get pushed apart: not when one holds the other
    if (this.lean) this.sway(dt); if (this.twist && this.twist.id === 'wind') this.blow(dt);
  };
  P.carrying = function (dt) {
    for (const f of [this.g.a, this.g.b]) { const p = f.carry; if (!p) continue; if (p.gone) { f.carry = null; continue; } if (f.st === 'down' || f.hull <= 0 || f.carriedBy || f.air > 0 || f.flung || isMech(p) && p.hull <= 0) { this.letgo(f); continue; }
      this.H.warm(this.g, f, dt * (4 * Math.min(1, weigh(p) / f.weight) + (p.kind === 'ingot' ? 5 : 0))); if (isMech(p)) { if (p.st !== 'down') { p.st = 'rest'; p.t = .15; } if (this.t - f.since > 1.8) this.hurl(f, f.face); } }
  };
  P.held = function (f) { f.x = f.was[0]; f.z = f.was[1]; };
  const Q1 = new C.Quaternion(), Q2 = new C.Quaternion();
  P.place = function (f) { // keep the load in front of the chest
    const p = f.carry; if (!p) return; const k = Math.min(1, (this.t - f.since) / .26), e = k * k * (3 - 2 * k), dx = Math.sin(f.face), dz = Math.cos(f.face), [x0, y0, z0] = f.from;
    if (isMech(p)) { const L = f.r * .75 + p.r * .8; p.x = x0 + (f.x + dx * L - x0) * e; p.z = z0 + (f.z + dz * L - z0) * e; p.y = y0 + ((f.y || 0) + Math.max(.3, 2.3 * f.c.scale - 1.9 * p.c.scale) - y0) * e; p.face = f.face + Math.PI; p.was = [p.x, p.z]; p.body.position.x = p.x; p.body.position.z = p.z; return; }
    const long = p.w >= p.d, L = f.r * .85 + (long ? p.d : p.w) / 2 + .1, b = p.body; b.position.set(x0 + (f.x + dx * L - x0) * e, y0 + ((f.y || 0) + Math.max(p.h / 2 + .12, 1.75 * f.c.scale) - y0) * e, z0 + (f.z + dz * L - z0) * e); Q1.setFromAxisAngle(UP, f.face + (long ? 0 : Math.PI / 2)); p.turn0.slerp(Q1, e, Q2); b.quaternion.copy(Q2); b.velocity.setZero(); b.angularVelocity.setZero(); b.aabbNeedsUpdate = true;
  };
  // a load held up as a shield takes the shots, until it is knocked out of the hands
  P.guard = function (p, s, at, dx, dz) {
    p.taken += s.dmg; if (p.boom) { p.hp -= s.dmg; if (p.hp <= 0) this.todo.push(() => this.blast(p)); return; } p.sore = (p.sore || 0) + s.dmg; if (p.soft && p.sore > 20) { this.dent(p, at, V(dx, 0, dz), 3 + p.sore * .1, 1); p.sore = 0; }
    if (p.taken > 40 + 90 * p.body.mass) { const f = p.held; this.letgo(f); p.body.velocity.set(dx * 3, 2, dz * 3); this.ev.push({ t: 'arena', kind: 'knocked', f, p }); }
  };
  P.crash = function (f, p, run, n, at) { // a thrown mech meets something
    this.ev.push({ t: 'arena', kind: 'crash', f, p, x: at.x, y: at.y, z: at.z }); f.flung = 0; f.air = Math.min(f.air, .1); this.todo.push(() => { if (p.boom) this.blast(p); else if (p.hp0) this.strike(p, 90 + f.weight * run * 9, n.x, n.z, 2, 'push', 8); else p.body.applyImpulse(V(n.x * run * .5 * f.weight, 0, n.z * run * .5 * f.weight), V()); this.harm(f, .07, 10, at.x, at.z); }); this.stats.hits.mech = (this.stats.hits.mech || 0) + 1; f.px *= .2; f.pz *= .2;
  };
  P.landed = function (f) { f.flung = 0; if (this.inLava(f.x, f.z) || this.info.sea && this.edges(f.x, f.z).some(e => e.d < 0)) return; this.ev.push({ t: 'arena', kind: 'landed', f, x: f.x, z: f.z }); this.harm(f, .05, 8, f.x, f.z); };

  /* ---- Things that explode, and set off what is next to them ---- */
  P.drum = function (x, z) { return this.thing('drum', { x, z, w: .95, h: 1.3, d: .95, mass: .09, hp: 14, boom: .5, slam: 1, asleep: 1 }); };
  P.tanker = function (x, z, ry, paint) { return this.thing('tanker', { x, z, ry, w: 1.8, h: 2, d: 5.4, mass: .55, hp: 50, boom: 1, soft: 1, slam: 1, paint, asleep: 1 }); };
  P.blast = function (p) {
    if (p.gone) return; const b = p.boom, { x, y, z } = p.body.position, R = 4 + 4 * b; if (p.held) this.letgo(p.held); this.drop(p); this.stats.boom++; this.ev.push({ t: 'arena', kind: 'blast', x, y, z, size: b, p });
    for (const f of [this.g.a, this.g.b]) { const dx = f.x - x, dz = f.z - z, d = hyp(dx, dz), q = 1 - Math.max(0, d - f.r) / R; if (q <= 0 || f.safe > 0) continue; const k = 7.2 * 5 * b * q / Math.max(.8, Math.sqrt(f.c.scale)); f.px += dx / (d || 1) * k; f.pz += dz / (d || 1) * k; this.stats.hits.blast = (this.stats.hits.blast || 0) + 1; this.harm(f, (.035 + .06 * b) * (.35 + .65 * q), 34 * b * q, x, z); }
    for (const o of [...this.things]) { const P0 = o.body.position, dx = P0.x - x, dz = P0.z - z, d = hyp(dx, dz) || 1, q = 1 - Math.max(0, d - Math.max(o.w, o.d) / 2) / R; if (q <= 0 || o.held || o.kind === 'tram') continue;
      if (o.hp0) this.strike(o, 330 * b * q, dx / d, dz / d, 2, 'push', 9); else if (o.boom) o.fuse = o.fuse || .1 + d * .05; else { const v = Math.min(15, 6 * b * q / Math.sqrt(o.body.mass)); o.body.wakeUp(); o.body.velocity.x += dx / d * v; o.body.velocity.z += dz / d * v; o.body.velocity.y += v * .55; o.body.angularVelocity.set(dz / d * v * .5, 0, -dx / d * v * .5); if (o.soft) this.dent(o, V(P0.x - dx / d * o.w * .4, P0.y, P0.z - dz / d * o.d * .4), V(dx / d, 0, dz / d), 6 + 12 * q * b, 1); } }
    if (!this.inLava(x, z) && !this.wetAt(x, z)) this.puddles.push({ kind: 'fire', x, z, r: 1.4 + 1.8 * b, t: 3 + 4 * b, max: 3 + 4 * b, fresh: 0, used: new Map() });
  };
  P.wetAt = function (x, z) { return this.id === 'harbour' && (this.level > .1 || x > 9 && z < -6 || x < -9 && z > 6); };

  /* ---- Harbour: knock a power pole down and its cable falls in the water ---- */
  P.pylon = function (x, z, side) { return this.thing('pylon', { x, z, w: .9, h: 9, d: .9, mass: 0, hp: 38, wx: 0, wz: 0, side }); };
  P.snap = function (p, dx, dz) { const L = hyp(dx, dz) || 1; this.drop(p); const o = this.thing('pole', { x: p.x, z: p.z, y: 4.6, w: .7, h: 8.4, d: .7, mass: .4 }); o.body.angularVelocity.set(dz / L * 1.1, 0, -dx / L * 1.1); o.body.allowSleep = false; this.live.push({ side: p.side, t: 15 }); this.ev.push({ t: 'arena', kind: 'snap', x: p.x, z: p.z, side: p.side }); };
  P.inLive = function (x, z) { return this.live.some(l => l.side > 0 ? x > 9 && z < -6 : x < -9 && z > 6); };

  /* ---- Foundry: the outer floor is twelve plates, and after 25 seconds they start to go ---- */
  const R0 = 12, R1 = 16.5, STEP = Math.PI / 6, STAY = new Set([4, 9, 10]);
  const prism = (pts, h) => { let turn = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; turn += p[0] * q[1] - q[0] * p[1]; }); if (turn < 0) pts = [...pts].reverse(); const n = pts.length, v = [...pts.map(p => V(p[0], h / 2, p[1])), ...pts.map(p => V(p[0], -h / 2, p[1]))], f = [pts.map((_, i) => n - 1 - i), pts.map((_, i) => n + i)]; for (let i = 0; i < n; i++) { const j = (i + 1) % n; f.push([j, j + n, i + n, i]); } return new C.ConvexPolyhedron({ vertices: v, faces: f }); };
  P.plating = function () {
    this.plates = []; for (let k = 0; k < 12; k++) { const a = k * STEP, cx = Math.sin(a) * 14, cz = Math.cos(a) * 14, at = (r, d) => [Math.sin(a + d) * r - cx, Math.cos(a + d) * r - cz], body = new C.Body({ mass: 0, shape: prism([at(R0 - .1, -STEP / 2), at(R1, -STEP / 2), at(R1, 0), at(R1, STEP / 2), at(R0 - .1, STEP / 2)], 3), position: V(cx, -1.5, cz), collisionFilterGroup: GROUND, collisionFilterMask: THING }); this.w.addBody(body); this.plates.push({ k, a, body, state: 'up', t: 0, stay: STAY.has(k) }); } this.nextPlate = 25;
  };
  P.plateAt = function (x, z) { return this.plates[(Math.round(Math.atan2(x, z) / STEP) + 12) % 12]; };
  P.lip = function (x, z) { return this.plates && this.plateAt(x, z).state === 'gone' ? R0 : R1; };
  P.crumble = function (dt) {
    for (const p of this.plates) { if (p.state === 'up') continue; p.t += dt; if (p.state === 'shake' && p.t > 1.8) { p.state = 'gone'; p.t = 0; this.w.removeBody(p.body); this.stats.plates++; for (const o of this.things) o.body.wakeUp(); this.ev.push({ t: 'arena', kind: 'sink', x: Math.sin(p.a) * 14.2, z: Math.cos(p.a) * 14.2, p }); } }
    if (this.t < this.nextPlate) return; const can = this.plates.filter(p => p.state === 'up' && !p.stay); if (can.length < 3) return; const { a, b } = this.g, edgy = [a, b].filter(f => hyp(f.x, f.z) > 10.5).map(f => this.plateAt(f.x, f.z)).filter(p => can.includes(p)), p = edgy.length && this.g.rnd() < .6 ? edgy[0] : can[this.g.rnd() * can.length | 0];
    p.state = 'shake'; p.t = 0; this.nextPlate = this.t + 4.5; this.ev.push({ t: 'arena', kind: 'creak', x: Math.sin(p.a) * 14.2, z: Math.cos(p.a) * 14.2, p });
  };
  // how far it is to each drop, and which way it lies
  P.edges = function (x, z) {
    if (this.info.sea) { const [X, Z] = this.info.sea; return [{ d: X - x, nx: 1, nz: 0 }, { d: X + x, nx: -1, nz: 0 }, { d: Z - z, nx: 0, nz: 1 }, { d: Z + z, nx: 0, nz: -1 }]; }
    if (!this.info.lava) return []; const R = hyp(x, z) || .01, nx = x / R, nz = z / R, bad = p => p.state !== 'up', out = [{ d: (this.plates && bad(this.plateAt(x, z)) ? R0 : R1) - R, nx, nz }];
    if (this.plates && R > 11) { const a = Math.atan2(x, z); for (const p of this.plates) if (bad(p)) { const u = wrap(p.a - a), d = (Math.abs(u) - STEP / 2) * R; if (d > 0 && d < 4) { const s = Math.sign(u); out.push({ d, nx: nz * s, nz: -nx * s }); } } } return out;
  };

  /* ---- A twist each fight ---- */
  const TWISTS = { rain: { name: 'Rain', note: 'Everyone cools faster, and loose things slide', cool: .6 }, heat: { name: 'Heatwave', note: 'Everyone cools down half as fast', cool: -.5 }, dark: { name: 'Blackout', note: 'Look for the glow of a hot mech' }, wind: { name: 'Strong wind', note: 'Gusts push everyone and everything' } };
  P.weather = function () { const ids = this.id === 'foundry' ? ['rain', 'heat', 'dark'] : ['rain', 'heat', 'dark', 'wind'], id = root.ArenaWorld.twist !== undefined ? root.ArenaWorld.twist : ids[this.g.rnd() * ids.length | 0]; if (!TWISTS[id]) return; this.twist = Object.assign({ id }, TWISTS[id]); if (id === 'rain') this.w.defaultContactMaterial.friction *= .5; if (id === 'wind') this.wind = { a: this.g.rnd() * 6.283, s: 0 }; };
  P.blow = function (dt) {
    const n = this.wind, was = n.s; n.s = Math.pow(Math.max(0, Math.sin(this.t * .85 - 1)), 2); n.a += dt * .06; const x = Math.sin(n.a) * n.s, z = Math.cos(n.a) * n.s; if (was < .1 && n.s >= .1) this.ev.push({ t: 'arena', kind: 'gust', a: n.a }); if (!n.s) return;
    for (const f of [this.g.a, this.g.b]) if (!f.carriedBy) { const k = 17 * dt / clamp(f.c.scale, .6, 2); f.px += x * k; f.pz += z * k; }
    for (const p of this.things) if (p.body.mass && !p.held && p.kind !== 'tram' && p.kind !== 'upper') { const k = Math.min(9, .26 * p.h * Math.max(p.w, p.d) / p.body.mass) * dt; if (n.s > .7) p.body.wakeUp(); p.body.velocity.x += x * k; p.body.velocity.z += z * k; }
    if (this.load && this.load.kind === 'crane' && this.load.state === 'ready') { this.load.vx += x * 6 * dt; this.load.vz += z * 6 * dt; }
  };

  /* ---- The oil rig: a deck on floats. Everything is worked out in the deck's own frame, so it is gravity that tilts ---- */
  P.rig = function () {
    const [X, Z] = this.info.sea; this.still(0, -1, 0, X * 2, 2, Z * 2); this.w.defaultContactMaterial.friction = .085; this.lean = { x: 0, z: 0, vx: 0, vz: 0 };
    this.container(-10.5, 1.15, -8, .1, 0, 1); this.container(11, 1.15, 7.5, 1.4, 1, 1); this.container(9.5, 1.15, -9.4, 0, 3, 1);
    for (const [x, z, ry] of [[-13, 4, .3], [-11.4, 6.2, .9], [5.5, -4, .1], [13.8, -2.5, .5], [-4.5, 2.5, 0]]) this.thing('crate', { x, z, ry, w: 1.9, h: 1.9, d: 1.9, mass: .2, soft: 1, slam: 1 });
    this.drum(-15, -3); this.drum(-15.2, -4.4); this.drum(5, 10.6); this.drum(15.6, 2.2); for (const p of this.things) p.body.sleep();
  };
  P.sway = function (dt) {
    const l = this.lean, [X, Z] = this.info.sea; let mx = 0, mz = 0, m = 0; for (const f of [this.g.a, this.g.b]) { const w = f.weight; m += w; mx += w * clamp(f.x, -X, X); mz += w * clamp(f.z, -Z, Z); } for (const p of this.things) { const w = p.body.mass * .5, q = p.body.position; if (q.y < -1.5) continue; m += w; mx += w * q.x; mz += w * q.z; }
    const big = this.twist && this.twist.id === 'wind' ? .03 : .014, tx = clamp(mx / m * .0125, -.15, .15) + Math.sin(this.t * .8) * big, tz = clamp(mz / m * .014, -.15, .15) + Math.sin(this.t * .63 + 1) * big;
    l.vx += ((tx - l.x) * 2.4 - l.vx * 1.7) * dt; l.vz += ((tz - l.z) * 2.4 - l.vz * 1.7) * dt; l.x += l.vx * dt; l.z += l.vz * dt; this.w.gravity.set(G * l.x, -G, G * l.z);
    if (hyp(l.x, l.z) > .05 && this.t - (l.woke || 0) > .5) { l.woke = this.t; for (const p of this.things) p.body.wakeUp(); }
    for (const f of [this.g.a, this.g.b]) if (!f.carriedBy && !f.air) { const k = (f.st === 'down' ? 150 : 62) * dt; f.px += l.x * k; f.pz += l.z * k; }
  };
  P.overboard = function (f, dt) {
    if (f.st === 'dash') return false; const e = this.edges(f.x, f.z).sort((a, b) => a.d - b.d)[0]; if (e.d > 0) return false; f.y = Math.max(-3.4, f.y - dt * 11); f.dip += dt;
    if (f.dip > .3 && !f.burn) { if (f.carry) this.letgo(f); const L = -e.d + 4.4 + f.r * .4; f.px = -e.nx * L * 7.2; f.pz = -e.nz * L * 7.2; f.vx = f.vz = 0; f.air = f.airs = .75; f.burn = 1.2; f.dip = 0; this.stats.sea++; if (f.st !== 'down') { f.st = 'rest'; f.t = .75; f.act = 0; this.H.vent(this.g, f, 25); } this.ev.push({ t: 'arena', kind: 'overboard', f, x: f.x, z: f.z }); this.harm(f, .08, 0, f.x + e.nx, f.z + e.nz); }
    return true;
  };

  /* ---- Every tick, after the physics ---- */
  P.after = function (dt) {
    for (const f of [this.g.a, this.g.b]) this.place(f); if (this.plates) this.crumble(dt);
    for (const p of [...this.things]) if (p.fuse && (p.fuse -= dt) <= 0) this.blast(p);
    if (this.live.length) { for (const l of this.live) l.t -= dt; this.live = this.live.filter(l => l.t > 0); for (const f of [this.g.a, this.g.b]) if (!f.air && !f.carriedBy && f.st !== 'dash' && this.inLive(f.x, f.z) && !(f.zap > this.t)) { f.zap = this.t + 1.3; this.stats.shock++; if (f.st !== 'down') { f.st = 'rest'; f.t = Math.max(f.t, .35); } this.ev.push({ t: 'arena', kind: 'shock', f, x: f.x, z: f.z }); this.harm(f, .025, 12, f.x, f.z); } }
  };

  /* ---- How a computer mech uses it. Returns true when it has nothing else to decide ---- */
  P.plot = function (me, foe, i, sharp) {
    const r = this.g.rnd, H = this.H, t = this.t; i.grab = false; if (me.carriedBy) { i.dash = r() < .012 + .03 * sharp; return true; }
    if (this.twist && this.twist.id === 'dark' && foe.heat < 45) i.aim += Math.sin(t * 2.3 + (me === this.g.a ? 2 : 0)) * .16;
    if (me.st !== 'free') return false; const go = (x, z, k) => { const m = hyp(x, z) || 1; i.mx = i.mx * (1 - k) + x / m * k; i.mz = i.mz * (1 - k) + z / m * k; };
    if (this.live.length) for (const l of this.live) if (hyp(me.x - l.side * 15.5, me.z + l.side * 10) < 9 && (this.inLive(me.x, me.z) || r() < .8)) go(-l.side * .6, l.side, .95);
    const d = H.dist(me, foe) - me.r - foe.r;
    if (me.carry) {
      let a = H.to(me, foe); if (isMech(me.carry)) { const e = this.edges(me.x, me.z).sort((p, q) => p.d - q.d)[0]; if (e && sharp > .4 && e.d < 13) a = Math.atan2(e.nx, e.nz); else { const p = this.things.find(p => (p.hp0 || p.boom) && !p.held && H.dist(me, p.body.position) < 11); if (p) a = H.to(me, p.body.position); else a = me.face; } }
      i.aim = a; i.dash = false; if (t - me.since > (isMech(me.carry) ? .45 : .5 + .5 * (1 - sharp)) && Math.abs(wrap(a - me.face)) < .3 && (d < 17 || isMech(me.carry)) && r() < .12) i.grab = !me.pressed; return false;
    }
    if (me.heat > 72 || i.dash) return false; if (me.weight >= foe.weight * 2 && !(me.grabcd > 0) && d < 5 && d > .8 && sharp > .3) go(foe.x - me.x, foe.z - me.z, .5); const p = this.near(me);
    if (p && (isMech(p) ? r() < .01 + .05 * sharp : p === me.goal && r() < .2)) { i.grab = !me.pressed; return false; }
    if (!(me.want > t)) { me.want = t + 7 + r() * 7; me.goal = null; if (r() < .25 + .4 * sharp) me.goal = this.things.filter(p => !p.hp0 && !p.held && !p.wet && p.body.mass && p.body.mass <= me.weight && p.kind !== 'upper' && p.kind !== 'tram' && !(p.kind === 'ingot' && me.heat > 40) && H.dist(me, p.body.position) < 10).sort((p, q) => H.dist(me, p.body.position) - H.dist(me, q.body.position))[0]; me.quit = t + 2.6; }
    if (me.goal && t < me.quit && !me.goal.gone && !me.goal.held) go(me.goal.body.position.x - me.x, me.goal.body.position.z - me.z, .85); else me.goal = null;
    return false;
  };
})(SCOPE);
/* Living arenas: the pictures. Reads the physics state in g.field and draws it. three.js r128. */
(function (root) {
  'use strict';
  const { INFO, PAINT } = root.ArenaWorld, YEL = 0xffd23f;
  function kit(ctx) {
    const T = ctx.THREE, group = ctx.group, one = new T.Object3D(), c = new T.Color(); let q = 7; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647;
    const solid = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .8, metalness: .05 }), hot = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .7, emissive: 0xff4a10, emissiveIntensity: .55 }), lit = new T.MeshBasicMaterial({ vertexColors: true, fog: false }), ghost = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, transparent: true, opacity: .28, depthWrite: false });
    // collect many small shapes into one mesh, so a whole scene is a few draw calls
    const pile = () => {
      const P = [], K = [], me = {
        add(geo, col, x, y, z, rx, ry, rz) { one.position.set(x || 0, y || 0, z || 0); one.rotation.set(rx || 0, ry || 0, rz || 0); one.updateMatrix(); const n = geo.index ? geo.toNonIndexed() : geo; n.applyMatrix4(one.matrix); const a = n.attributes.position; for (let i = 0; i < a.count; i++) { if (typeof col === 'function') { if (i % 3 === 0) c.set(col((a.getX(i) + a.getX(i + 1) + a.getX(i + 2)) / 3, (a.getY(i) + a.getY(i + 1) + a.getY(i + 2)) / 3, (a.getZ(i) + a.getZ(i + 1) + a.getZ(i + 2)) / 3)); } else if (!i) c.set(col); P.push(a.getX(i), a.getY(i), a.getZ(i)); K.push(c.r, c.g, c.b); } return me; },
        box(w, h, d, col, x, y, z, ry, rx, rz) { return me.add(new T.BoxGeometry(w, h, d), col, x, y, z, rx, ry, rz); },
        geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.computeVertexNormals(); return g; },
        mesh(mat, up, shadow) { const m = new T.Mesh(me.geo(), mat || solid); m.castShadow = shadow !== false && mat !== lit; m.receiveShadow = mat !== lit; (up || group).add(m); return m; }
      }; return me;
    };
    const cyl = (a, b, h, n, open) => new T.CylinderGeometry(a, b, h, n, 1, !!open), disc = (r, n) => new T.CircleGeometry(r, n || 32).rotateX(-Math.PI / 2), ring = (a, b, n) => new T.RingGeometry(a, b, n || 64).rotateX(-Math.PI / 2);
    const flat = (geo, col, o, x, y, z) => { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: o, depthWrite: false })); m.position.set(x || 0, y || 0, z || 0); group.add(m); return m; };
    const light = (fog, near, far, up, down, hk, sun, sk, at) => { ctx.fog.color.set(fog); ctx.fog.near = near; ctx.fog.far = far; ctx.hemi.color.set(up); ctx.hemi.groundColor.set(down); ctx.hemi.intensity = hk; ctx.sun.color.set(sun); ctx.sun.intensity = sk; ctx.sun.position.set(...at); };
    const sky = ctx.sky, mix = (c, to, k) => '#' + new T.Color(c).lerp(new T.Color(to), k).getHexString(); ctx.dim = null; const heaven = (...a) => sky(...a.map(c => ctx.dim ? mix(c, ctx.dim[0], ctx.dim[1]) : c)); return { heaven, T, group, rnd, solid, hot, lit, ghost, pile, cyl, disc, ring, flat, light };
  }

  /* ---- Loose things: how each one is built. All in its own space, centre at 0 ---- */
  const shade = (c, k) => { const f = n => Math.min(255, Math.round((c >> n & 255) * k)) << n; return f(16) | f(8) | f(0); };
  const MAKE = {
    container(k, p) { const c = PAINT[p.paint], dk = shade(c, .7), g = new k.T.BoxGeometry(5.4, 2.3, 2.3, 27, 4, 4), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), y = a.getY(i); if (Math.abs(x) < 2.6 && Math.abs(y) < 1.1) a.setZ(i, z * (Math.round((x + 2.7) / .2) % 2 ? .965 : 1)); } return k.pile().add(g, (x, y) => p.slam && Math.abs(x) < .3 ? YEL : Math.abs(y) > .87 || Math.abs(x) > 2.5 ? dk : c); },
    ingot(k) { const g = new k.T.BoxGeometry(3, 1.4, 1.9, 10, 3, 5), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const s = 1 - (a.getY(i) + .7) * .2; a.setX(i, a.getX(i) * s); a.setZ(i, a.getZ(i) * s); } return k.pile().add(g, x => Math.abs(x) < .25 ? YEL : 0xff7a34); },
    car(k, p) { const B = (w, h, d, n) => new k.T.BoxGeometry(w, h, d, 3, 2, n || 5), m = k.pile().add(B(1.06, .42, 2.16, 8), p.paint, 0, -.08, 0).add(B(.9, .38, 1.15), 0x2f3b44, 0, .3, -.1).add(new k.T.BoxGeometry(.3, .06, 1.17), YEL, 0, .5, -.1); for (const x of [-.5, .5]) for (const z of [-.66, .66]) m.add(k.cyl(.22, .22, .16, 8), 0x23292f, x, -.26, z, 0, 0, Math.PI / 2); return m; },
    tram(k) { const m = k.pile(); for (const s of [-1, 1]) { const x = s * 4.45; m.add(new k.T.BoxGeometry(8.6, 2.5, 2.3, 16, 4, 3), 0xd8482f, x, 0, 0).add(new k.T.BoxGeometry(8.66, .9, 2.36, 16, 1, 1), 0x24343c, x, .4, 0).add(new k.T.BoxGeometry(8.3, .3, 2, 12, 1, 1), 0xf3ead6, x, 1.4, 0).box(8, .4, 1.8, 0x39424b, x, -1.4, 0); for (let i = 0; i < 6; i++) m.box(.2, .95, 2.42, 0xf3ead6, x - 3.6 + i * 1.44, .4, 0); for (const z of [-.7, .7]) m.box(.1, .3, .3, 0xfff6c0, x + s * 4.33, -.7, z); } return m; },
    tank(k) { return k.pile().add(new k.T.CylinderGeometry(1.6, 1.6, 2, 14, 4), 0x3f8fa3, 0, -.25, 0).add(new k.T.ConeGeometry(1.8, .8, 14, 2), 0x2f6f80, 0, 1.1, 0); },
    tower(k) { const m = k.pile().add(k.cyl(1.6, 1.6, 2, 14), 0x3f8fa3, 0, 1.4, 0).add(new k.T.ConeGeometry(1.8, .8, 14), 0x2f6f80, 0, 2.75, 0); legs(k, m, -3); return m; },
    building(k, p) { const m = k.pile(); for (let j = 0; j < p.fl; j++) for (const x of [0, 1]) for (const z of [0, 1]) cell(k, m, p, x, j, z, (x - .5) * p.w / 2, (j + .5) * p.fh - p.h / 2, (z - .5) * p.d / 2); return m; },
    upper(k, p) { const m = k.pile(), o = p.of; for (let j = p.c; j < o.fl; j++) for (const x of [0, 1]) for (const z of [0, 1]) cell(k, m, o, x, j, z, (x - .5) * o.w / 2, (j - p.c + .5) * o.fh - p.h / 2, (z - .5) * o.d / 2); return m; },
    stump(k, p) { const m = k.pile(), o = p.of; for (let j = 0; j < p.c; j++) for (const i of [0, 1]) { const x = p.alongX ? (p.s > 0 ? 0 : 1) : i, z = p.alongX ? i : (p.s > 0 ? 0 : 1); cell(k, m, o, x, j, z, p.alongX ? 0 : (i - .5) * o.w / 2, (j + .5) * o.fh - p.h / 2, p.alongX ? (i - .5) * o.d / 2 : 0); } return m; },
    drum(k) { return k.pile().add(k.cyl(.47, .47, 1.25, 12), 0xc93a2b).add(k.cyl(.5, .5, .1, 12), 0x8f2a20, 0, .3, 0).add(k.cyl(.5, .5, .1, 12), 0x8f2a20, 0, -.3, 0).add(k.cyl(.485, .485, .26, 12), YEL).add(k.cyl(.12, .12, .1, 6), 0x2b3138, .2, .65, 0); },
    tanker(k, p) { const B = (w, h, d) => new k.T.BoxGeometry(w, h, d, 2, 2, 3), m = k.pile().add(new k.T.CylinderGeometry(.82, .82, 3.5, 12, 5).rotateX(Math.PI / 2), (x, y) => Math.abs(y - .15) < .16 ? 0xd8482f : p.paint, 0, .15, -.85).add(B(1.7, 1.5, 1.35), 0xd8482f, 0, .1, 1.95).add(B(1.5, .55, .1), 0x2f3b44, 0, .4, 2.62).add(B(1.5, .2, 5.2), 0x39424b, 0, -.68, 0).add(k.cyl(.3, .3, .2, 8), YEL, 0, 1.02, -.5); for (const x of [-.75, .75]) for (const z of [-2.1, -1.2, 1.9]) m.add(k.cyl(.36, .36, .28, 9), 0x23292f, x, -.64, z, 0, 0, Math.PI / 2); return m; },
    crate(k) { const g = new k.T.BoxGeometry(1.9, 1.9, 1.9, 6, 6, 6); return k.pile().add(g, (x, y, z) => [x, y, z].filter(v => Math.abs(v) > .68).length > 1 ? 0x2f6f80 : 0xe08a3c); },
    pylon(k) { const m = k.pile().add(k.cyl(.2, .32, 9, 8), 0x6b5a4a).box(.8, .5, .8, 0x4b5666, 0, -4.25, 0).box(3, .22, .22, 0x55483c, 0, 3.6, 0).box(2.2, .22, .22, 0x55483c, 0, 2.7, 0).add(k.cyl(.36, .36, .5, 8), YEL, 0, -2.9, 0); for (const x of [-1.4, 0, 1.4]) m.add(k.cyl(.09, .13, .4, 6), 0xbfe3ee, x, 3.9, 0); return m; },
    pole(k) { return k.pile().add(k.cyl(.2, .3, 8.4, 8), 0x6b5a4a).box(3, .22, .22, 0x55483c, 0, 3.3, 0).box(2.2, .22, .22, 0x55483c, 0, 2.4, 0).add(k.cyl(.36, .36, .5, 8), YEL, 0, -2.6, 0); },
    chunk(k, p) { const m = k.pile(); cell(k, m, p.of, p.cell[0], p.cell[1], p.cell[2], 0, 0, 0, p.k + .04); return m; }
  };
  const legs = (k, m, y) => { for (const x of [-1, 1]) for (const z of [-1, 1]) m.box(.24, 3.5, .24, YEL, x, y + 1.75, z); m.box(2.2, .14, .14, 0xc79a1c, 0, y + 1.6, 1).box(2.2, .14, .14, 0xc79a1c, 0, y + 1.6, -1).box(.14, .14, 2.2, 0xc79a1c, 1, y + 1.6, 0).box(.14, .14, 2.2, 0xc79a1c, -1, y + 1.6, 0); };
  // a quarter of one floor: painted outside with windows, bare concrete where it was joined to the rest
  function cell(k, m, p, ix, j, iz, x, y, z, s) {
    const w = p.w / 2 * (s || 1), d = p.d / 2 * (s || 1), h = p.fh * (s || 1), sx = ix ? 1 : -1, sz = iz ? 1 : -1, con = 0x9d958a;
    m.add(new k.T.BoxGeometry(w, h, d), (a, b, c) => { const u = a - x, v = c - z; return u * sx > w * .49 || v * sz > d * .49 ? p.paint : con; }, x, y, z);
    m.box(w + .08, .1, d + .08, 0xd9d2c2, x + sx * .04, y + h / 2 - .03, z + sz * .04);
    for (const t of [-.25, .25]) { m.box(.5, h * .5, .06, 0x3f6072, x + t * w * 1.05, y, z + sz * d / 2); m.box(.06, h * .5, .5, 0x3f6072, x + sx * w / 2, y, z + t * d * 1.05); }
    if (j === p.fl - 1) { m.box(w, .06, d, 0xd9d2c2, x, y + h / 2 + .02, z); if (ix !== iz) m.box(w * .5, .5, d * .5, ix ? 0x39424b : 0xb9b1a2, x, y + h / 2 + .25, z); }
  }
  // sheet metal: fold the shape at the crease, then push in every dent
  function bendTo(mesh, p) {
    const a = mesh.geometry.attributes.position, b = mesh.base || (mesh.base = a.array.slice()), o = a.array;
    for (let i = 0; i < o.length; i += 3) {
      let x = b[i], y = b[i + 1], z = b[i + 2];
      if (p.bend) { const dx = x - p.at, s = Math.max(-1, Math.min(1, dx / .5)), t = p.bend / 2 * s * p.fold, cs = Math.cos(t), sn = Math.sin(t); if (p.axis === 'z') { x = p.at + cs * dx + sn * z; z = -sn * dx + cs * z; } else { x = p.at + cs * dx + sn * y; y = -sn * dx + cs * y; } }
      for (const q of p.dents) { const u = x - q.x, v = y - q.y, w = z - q.z, r = 1 - Math.sqrt(u * u + v * v + w * w) / q.r; if (r <= 0) continue; const e = q.depth * r * (2 - r) * (.82 + .18 * Math.sin(b[i] * 17 + b[i + 1] * 23 + b[i + 2] * 13)); x += q.dx * e; y += q.dy * e; z += q.dz * e; }
      o[i] = x; o[i + 1] = y; o[i + 2] = z;
    }
    a.needsUpdate = true; mesh.geometry.computeBoundingSphere();
  }

  /* ---- The scenery that never moves ---- */
  const SCENE = {
    foundry(k, ctx, F) {
      k.heaven('#15161f', '#2a1d22', '#4a2a22', '#1a1418'); k.light(0x2a2028, 45, 130, 0x9fb0d8, 0x9a4420, .85, 0xffe0bc, .85, [-18, 34, 16]);
      const m = k.pile(), l = k.pile(), rnd = k.rnd, iron = 0x3d4654, dark = 0x232833, brick = 0x5b3430;
      l.add(k.ring(11.4, 22.6, 60), 0xff8a1f, 0, -.55, 0);
      m.add(k.cyl(12, 11.8, 3, 48), iron, 0, -1.5, 0).add(k.ring(11.75, 11.9, 72), dark, 0, .02, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; m.box(.12, .02, 11.4, dark, Math.sin(a) * 6, .012, Math.cos(a) * 6, a); } for (const r of [5, 10.5]) m.add(k.ring(r, r + .13), dark, 0, .02, 0);
      for (let i = 0; i < 40; i++) { const a = rnd() * 6.283, r = rnd() * 11.4; m.add(k.disc(.12, 5), 0x56627a, Math.sin(a) * r, .02, Math.cos(a) * r); }
      for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; m.box(6, 2.4, 1.1, i % 2 ? brick : dark, Math.sin(a) * 22.8, -.3, Math.cos(a) * 22.8, a); }
      m.box(7, 3, 6, 0x4b5666, -17.2, -1.49, 0).add(k.cyl(2.7, 2.7, .35, 24), dark, -14.6, .1, 0).box(1.6, 3.2, 3, 0x2f8580, -19.4, 1.5, 0).add(k.cyl(.3, .3, 3, 8), 0xf0ebe0, -17.9, 2.6, 0, 0, 0, Math.PI / 2);
      for (let i = 0; i < 13; i++) { const x = -60 + i * 10, h = 16 + i * 7 % 5 * 5, z = -42 - i % 3 * 6; m.box(9, h, 8, [0x2b2a36, 0x352c35, 0x24252f][i % 3], x, h / 2 - 4, z); if (i % 2) l.box(3, 5, .4, 0xff8a3a, x, 3, z + 4.4); m.add(k.cyl(1.3, 1.7, 14, 8), 0x302833, x + 2, h + 2, z - 2); } m.add(k.disc(120, 24), 0x1d1b22, 0, -4, 0);
      m.mesh(k.solid); l.mesh(k.lit);
      const crust = []; for (const dir of [1, -1]) { const c = k.pile(); for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, r = 17.4 + rnd() * 4; c.add(k.disc(.25 + rnd() * .8, 5 + i % 3), dir > 0 ? 0x6a2010 : i % 2 ? 0xffd766 : 0x8a2c12, Math.sin(a) * r, dir > 0 ? -.5 : -.52, Math.cos(a) * r, 0, rnd() * 6); } const g = c.mesh(k.lit); g.spin = dir * .025; crust.push(g); }
      const S = Math.PI / 12, slab = F.plates.map(p => { const at = (r, d) => new k.T.Vector2(Math.sin(d) * r, Math.cos(d) * r), sh = new k.T.Shape([at(12, -S), at(16.5, -S), at(16.5, -S / 2), at(16.5, 0), at(16.5, S / 2), at(16.5, S), at(12, S), at(12, 0)]), q = k.pile().add(new k.T.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }).rotateX(Math.PI / 2), (x, y, z) => y > -.01 ? iron : 0x2b303c); for (const s of [-1, 1]) { q.box(.1, .02, 4.4, dark, Math.sin(s * S) * 14.2 - s * .06, .012, Math.cos(S) * 14.2, s * S); q.box(4.2, .03, .5, 0xc9502a, s * 2.08, .015, 15.98, s * S / 2); } for (const s of [-1, 0, 1]) q.add(k.cyl(.16, .16, .08, 6), 0x59657c, Math.sin(s * S * .7) * 12.7, .03, Math.cos(s * S * .7) * 12.7); const o = new k.T.Group(); o.rotation.y = p.a; k.group.add(o); const i = q.mesh(k.solid, o); return { p, i }; });
      const pool = k.flat(k.disc(2.35, 24), 0x39c4d4, .95, -14.6, .29, 0), lamp = new k.T.PointLight(0xff9a3a, 0, 20, 1.6); k.group.add(lamp);
      const L = new k.T.Group(), tip = new k.T.Group(); k.group.add(L); L.add(tip); k.pile().add(k.cyl(1.95, 1.5, 3, 14), 0x7c879b).add(k.cyl(2.05, 2.05, .35, 14), dark, 0, .7, 0).box(.7, .7, .7, YEL, 0, -.2, 1.9).mesh(k.solid, tip); k.pile().add(k.cyl(1.6, 1.6, .1, 14), 0xffc04a, 0, 1.52, 0).mesh(k.lit, tip); k.pile().box(3.2, .5, 1.6, YEL, 0, 4.4, 0).box(.18, 4.2, .18, dark, -1.5, 2.3, 0).box(.18, 4.2, .18, dark, 1.5, 2.3, 0).box(.16, 22, .16, 0x596476, -1, 15.5, 0).box(.16, 22, .16, 0x596476, 1, 15.5, 0).mesh(k.solid, L);
      const stream = k.pile().add(k.cyl(.32, .5, 1, 10), 0xffb03a, 0, .5, 0).mesh(k.lit); let em = 0;
      return dt => {
        for (const c of crust) c.rotation.y += c.spin * dt; pool.material.opacity = F.pool.cd > 0 ? .25 : .95; pool.material.color.set(F.pool.cd > 0 ? 0x4f5f68 : 0x39c4d4);
        for (const { p, i } of slab) { if (p.state === 'shake') { const q = Math.min(1, p.t); i.position.y = -Math.random() * .1 * q; i.rotation.x = Math.sin(p.t * 47) * .008 * q; if (Math.random() < dt * 14) { const a = p.a + (Math.random() - .5) * .5, r = Math.random() < .5 ? 12 : 16.4; ctx.puff(Math.sin(a) * r, .1, Math.cos(a) * r, 2, 0xffb03a, 3, .22, .6, 2); } } else if (p.state === 'gone') { i.visible = p.t < 3; i.position.y = -p.t * p.t * .5; i.rotation.x = Math.min(.5, p.t * p.t * .25); } }
        const l = F.load; L.position.set(l.x - 1.6, 11.5, l.z); tip.rotation.z = -1.15 * l.tip; const on = l.state === 'pour'; stream.visible = on; if (on) { const y = Math.min(1, (1 - l.t) * 4); stream.position.set(l.x, 12 * (1 - y), l.z); stream.scale.set(1, 12 * y, 1); if ((em += dt) > .03) { em = 0; ctx.puff(l.x, .3, l.z, 3, 0xffd766, 7, .3, .5); } } k.veil(L); lamp.position.set(l.x, 3, l.z); lamp.intensity = on ? 2.4 : 0;
        if (Math.random() < dt * 7) { const a = Math.random() * 6.3, r = 17 + Math.random() * 4.5; ctx.puff(Math.sin(a) * r, -.4, Math.cos(a) * r, 1, 0xffc04a, 1, .28, .9, 2.4); }
      };
    },
    harbour(k, ctx, F) {
      k.heaven('#e8695f', '#f7a88f', '#ffd9b8', '#1d5f63'); k.light(0xf2a58d, 60, 190, 0xffe0d0, 0x3b7f80, .8, 0xfff0d8, 1.05, [-22, 34, 12]);
      const m = k.pile(), con = 0x2f8580, con2 = 0x37958f, st = 0xc4493a, sd = 0x99372f; m.add(k.disc(390, 40), 0x1d5f63, 0, -2.4, 0);
      for (const [x, z, w, d] of [[0, 0, 44, 12], [-6.5, -10, 31, 8], [6.5, 10, 31, 8]]) m.box(w, 3, d, con, x, -1.5, z); for (const x of [15.5, -15.5]) m.box(13, 2, 8, 0x256f72, x, -2, x > 0 ? -10 : 10);
      for (const x of [-14, -7, 0, 7, 14]) m.box(.16, .02, 11, 0x5fb0a6, x, .01, 0); for (const z of [-5.5, 5.5]) m.box(28, .02, .16, 0x5fb0a6, 0, .01, z);
      const fence = (x1, z1, x2, z2) => { const L = Math.hypot(x2 - x1, z2 - z1), n = Math.round(L / 4), a = Math.atan2(x2 - x1, z2 - z1); for (let i = 0; i <= n; i++) m.box(.5, 1.1, .5, 0xe4553f, x1 + (x2 - x1) * i / n, .5, z1 + (z2 - z1) * i / n); m.box(.16, .22, L, 0xf0ebe0, (x1 + x2) / 2, .85, (z1 + z2) / 2, a); }; fence(-21.8, -13.8, 8.8, -13.8); fence(-21.8, -13.8, -21.8, 5.8); fence(21.8, -5.8, 21.8, 13.8); fence(-8.8, 13.8, 21.8, 13.8);
      m.box(14, 3, 7, con2, 0, -1.5, -20); for (const x of [-4.5, 4.5]) for (const z of [-22, -18]) m.box(.9, 20, .9, st, x, 10, z); for (const y of [6, 13]) for (const z of [-22, -18]) m.box(9.6, .7, .7, sd, 0, y, z); m.box(10, 1.2, 5.4, st, 0, 20, -20).box(3, 2.4, 3, 0xf0ebe0, -3, 21.8, -20);
      m.box(46, 9, 9, 0x8d3f3d, -26, 0, -40).box(9, 8, 7, 0xf0ebe0, -43, 8, -40); for (let i = 0; i < 6; i++) m.box(5.4, 2.3, 2.3, PAINT[i % 3], -34 + i * 6, 5.65, -40);
      for (let i = 0; i < 7; i++) { const a = 2.1 + i * .34, r = 66 + i % 3 * 16, h = 22 + i * 7 % 13, c = [0xb9584f, 0xc87362, 0x9b4a49][i % 3], b = i * 1.3, X = Math.sin(a) * r, Z = Math.cos(a) * r, at = (w, H, d, u, y) => m.box(w, H, d, c, X + Math.cos(b) * u, y - 3, Z - Math.sin(b) * u, b); at(1.2, h, 1.2, -3, h / 2); at(1.2, h, 1.2, 3, h / 2); at(9, 1.6, 3, 0, h * .72); at(34, 1.4, 1.8, 8, h); }
      m.mesh(k.solid);
      const slips = [15.5, -15.5].map(x => k.flat(new k.T.PlaneGeometry(13, 8).rotateX(-Math.PI / 2), 0x5fd6d2, .72, x, -.42, x > 0 ? -10 : 10)), tide = k.flat(new k.T.PlaneGeometry(44, 28).rotateX(-Math.PI / 2), 0x4cc4c0, .5); tide.visible = false;
      const foam = k.pile(); for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1; foam.box(1 + k.rnd() * 2, .01, .1, 0xd9fff6, s * (15.5 + (k.rnd() - .5) * 9), 0, -s * (10 + (k.rnd() - .5) * 6)); } const fo = foam.mesh(k.lit);
      const boom = new k.T.Group(); boom.position.set(0, 21, -20); k.group.add(boom); const bp = k.pile(); for (const x of [-.7, .7]) bp.box(.4, .7, 1, st, x, 0, .5); for (let i = 0; i < 10; i++) bp.box(1.6, .25, .012, sd, 0, 0, i / 9); const arm = bp.mesh(k.solid, boom); k.pile().box(.6, 6, .6, st, 0, 3, 0).box(2.4, 2, 5, 0x8a9296, 0, 0, -4).mesh(k.solid, boom);
      const trolley = k.pile().box(2.2, .7, 1.8, YEL).mesh(k.solid), ropes = k.pile().box(.09, 1, .09, 0x2b2f33, -1, .5, 0).box(.09, 1, .09, 0x2b2f33, 1, .5, 0).mesh(k.solid), hook = k.pile().box(3, .5, 1.6, YEL).mesh(k.solid), hung = PAINT.map((_, i) => { const h = MAKE.container(k, { paint: i, slam: 1 }).mesh(k.solid); h.visible = false; return h; }), A = new k.T.Vector3(), B = new k.T.Vector3();
      const span = (x1, y1, z1, x2, y2, z2) => { const A = new k.T.Vector3(x1, y1, z1), B = new k.T.Vector3(x2, y2, z2), o = k.pile().box(.09, 1, .09, 0x23292f, 0, .5, 0).mesh(k.solid); o.position.copy(A); o.quaternion.setFromUnitVectors(new k.T.Vector3(0, 1, 0), B.sub(A).normalize()); o.scale.y = A.distanceTo(new k.T.Vector3(x2, y2, z2)); return o; };
      const cable = [1, -1].map(s => ({ s, up: [-1.4, 1.4].map(d => span(s * 8.2 + d, 8.4, -s * 7.4, s * 38 + d, 7, -s * 26)), down: span(s * 8.6, .3, -s * 7.4, s * 15, -.35, -s * 10.5), glow: k.flat(new k.T.PlaneGeometry(13, 8).rotateX(-Math.PI / 2), 0xe8ffff, 0, s * 15.5, .1, -s * 10) })); let buzz = 0;
      return (dt, t) => {
        for (const c of cable) { const cut = !F.things.some(p => p.kind === 'pylon' && p.side === c.s), l = F.live.find(l => l.side === c.s); for (const o of c.up) o.visible = !cut; c.down.visible = cut; c.glow.material.opacity = l ? Math.max(0, Math.random() * .8 - .25) * Math.min(1, l.t) : 0; if (l && Math.random() < dt * 26) ctx.puff(c.s * (15.5 + (Math.random() - .5) * 12), .2, -c.s * (10 + (Math.random() - .5) * 7), 2, 0xbff8ff, 6, .16, .25); if (l && (buzz -= dt) < 0) { buzz = .16 + Math.random() * .3; ctx.tone('noise', 7000, 2600, .09, .12); } }
        for (const s of slips) s.position.y = Math.min(.02, F.level) + Math.sin(t * 1.3) * .03; tide.visible = F.level > .03; tide.position.y = F.level + Math.sin(t * 1.1) * .03; fo.position.y = F.level + .04 + Math.sin(t * 1.3) * .03; fo.position.x = Math.sin(t * .4) * .6;
        const l = F.load, on = l.state === 'ready' || l.t < 2.2; boom.rotation.y = Math.atan2(l.tx, l.tz + 20); arm.scale.z = Math.max(8, Math.hypot(l.tx, l.tz + 20) + 2); trolley.position.set(l.tx, 20.3, l.tz); A.set(l.tx, 20, l.tz); B.set(l.x, on ? 14.1 : 17, l.z); ropes.position.copy(B); ropes.quaternion.setFromUnitVectors(k.up || (k.up = new k.T.Vector3(0, 1, 0)), A.clone().sub(B).normalize()); ropes.scale.y = A.distanceTo(B); hook.position.copy(B); hook.quaternion.copy(ropes.quaternion);
        const next = l.state === 'ready' ? l.paint : (l.paint + 1) % 4; hung.forEach((h, i) => { h.visible = on && i === next; if (h.visible) { h.position.set(l.x, 12.6, l.z); h.quaternion.copy(ropes.quaternion); k.veil(h); } }); k.veil(boom); k.veil(hook); k.veil(ropes); k.veil(trolley);
      };
    },
    rig(k, ctx, F) {
      k.heaven('#5f7f96', '#9db4bd', '#e9d3b4', '#23434e'); k.light(0x9fb3b8, 60, 210, 0xdbe8ee, 0x35535a, .75, 0xffe3bd, 1, [-24, 30, 10]);
      const [X, Z] = F.info.sea, W = new k.T.Group(), w = k.pile(), m = k.pile(), deck = 0x566069, or = 0xe2703a, dk = 0x3a434b; k.group.add(W);
      w.add(k.disc(400, 40), 0x24505c, 0, -3.6, 0); for (let i = 0; i < 9; i++) { const a = 2 + i * .27, R = 90 + i % 3 * 30, x = Math.sin(a) * R, z = Math.cos(a) * R; w.box(1.4, 26, 1.4, 0x6d8087, x, 9, z).box(9, 3, 9, 0x6d8087, x, 5, z).box(4, 5, 4, 0x7d9097, x + 2, 9, z); } w.mesh(k.solid, W);
      const foam = []; for (const s of [1, -1]) { const f = k.pile(); for (let i = 0; i < 60; i++) { const a = k.rnd() * 6.283, R = 24 + k.rnd() * 40; f.box(1.5 + k.rnd() * 3, .02, .18, 0x5f97a0, Math.sin(a) * R, -3.5, Math.cos(a) * R); } const o = f.mesh(k.lit, W); o.dir = s; foam.push(o); }
      m.box(X * 2, 1.6, Z * 2, deck, 0, -.8, 0).box(X * 2 - 2, .8, Z * 2 - 2, dk, 0, -1.9, 0); for (const x of [-12, 12]) { m.box(5, 2.2, Z * 2 + 4, or, x, -4, 0); for (const z of [-9, 9]) m.add(k.cyl(1.5, 1.7, 4, 12), or, x, -3, z); }
      for (let i = 0; i < 36; i++) for (const z of [-Z + .35, Z - .35]) m.box(1, .03, .7, i % 2 ? 0xffd23f : 0x23292f, -X + .5 + i, .015, z); for (let i = 1; i < 25; i++) for (const x of [-X + .35, X - .35]) m.box(.7, .03, 1, i % 2 ? 0xffd23f : 0x23292f, x, .015, -Z + .5 + i);
      for (let i = -2; i < 3; i++) m.box(.1, .02, Z * 2 - 2, 0x4a535b, i * 6, .012, 0); for (const z of [-6, 6]) m.box(X * 2 - 2, .02, .1, 0x4a535b, 0, .012, z); m.add(k.ring(4.6, 4.95, 48), 0xf0ebe0, 0, .02, 0).box(.5, .02, 3.6, 0xf0ebe0, -1.1, .02, 0).box(.5, .02, 3.6, 0xf0ebe0, 1.1, .02, 0).box(2, .02, .5, 0xf0ebe0, 0, .02, 0);
      for (const [x, z, a] of [[-15, -Z, 0], [-9, -Z, 0], [14, -Z, 0], [-X, -9, 1.571], [X, 8, 1.571], [X, -8, 1.571]]) { for (const d of [-1.8, 1.8]) m.box(.16, 1.2, .16, 0xf0ebe0, x + Math.cos(a) * d, .6, z + Math.sin(a) * d); m.box(3.8, .12, .12, 0xf0ebe0, x, 1.15, z, a); }
      m.box(12, 1.6, 9, dk, 2, -.8, -Z - 4.6); for (const x of [-2, 6]) for (const z of [-20.5, -14.5]) m.box(.55, 22, .55, or, x, 11, z, 0); for (let y = 3; y < 22; y += 4.5) { for (const z of [-20.5, -14.5]) m.box(8.4, .3, .3, 0xb9542a, 2, y, z).box(9.4, .22, .22, 0xb9542a, 2, y + 2.2, z, 0, 0, y % 2 ? .5 : -.5); for (const x of [-2, 6]) m.box(.3, .3, 6.4, 0xb9542a, x, y, -17.5); } m.box(5, 1.2, 4, 0xf0ebe0, 2, 22.4, -17.5).box(5, 3.6, 5, 0xf0ebe0, 10.5, 1.8, -Z - 4).box(5.05, .9, 5.05, 0x2f3b44, 10.5, 2.5, -Z - 4); m.box(.4, 15, .4, dk, -13, 6, -Z - 3, 0, 0, .25);
      m.mesh(k.solid); const Q = new k.T.Quaternion(), U = new k.T.Vector3(0, 1, 0), N = new k.T.Vector3(), sun = ctx.sun.position.clone(); k.tilt = Q;
      return (dt, t) => { const l = F.lean; N.set(-l.x, 1, -l.z).normalize(); Q.setFromUnitVectors(U, N); W.quaternion.copy(Q); ctx.sun.position.copy(sun).applyQuaternion(Q); for (const f of foam) { f.position.x = Math.sin(t * .3) * 3 * f.dir; f.rotation.y += dt * .01 * f.dir; } if (Math.random() < dt * 30) ctx.puff(-14.9, 13.6, -Z - 3, 2, Math.random() < .5 ? 0xff8a1f : 0xffd766, 1.6, .7, .7, 4); };
    },
    city(k, ctx) {
      k.heaven('#8fcbe4', '#bfe3ee', '#e6f2ee', '#a9a698'); k.light(0xc9e6ec, 55, 150, 0xeaf7ff, 0x9a9184, .62, 0xfff0cc, .8, [-24, 30, 14]);
      const m = k.pile(), road = 0x5e6770, far = [0xb7cdd4, 0xd8cdbd, 0xc2b9b4, 0xa9c3cc]; m.box(150, 2, 150, 0x9a958a, 0, -1.06, 0).box(40, 2, 40, 0xb7ae9d, 0, -1.02, 0).box(150, .02, 9, road, 0, .0, 1).box(9, .02, 150, road, 0, .002, 0);
      for (let i = 0; i < 9; i++) for (const z of [-5.2, 7.2]) m.box(.5, .02, 1.7, 0xeef0ea, -4 + i, .012, z); for (const z of [.2, 1.8]) m.box(150, .05, .16, 0xb8c2c8, 0, .02, z);
      for (const x of [-20.4, 20.4]) for (const z of [-2.6, 4.8]) m.box(.35, .7, 1.7, 0xd8482f, x, .35, z); for (const z of [-20.4, 20.4]) for (let i = 0; i < 4; i++) m.box(2, .7, .35, i % 2 ? 0xd8482f : 0xf3ead6, -3.1 + i * 2.1, .35, z);
      for (const x of [-19.4, 19.4]) m.box(.3, 3.4, .3, 0x39424b, x, 1.7, -3.6);
      for (let i = 0; i < 46; i++) { const x = -72 + i % 16 * 9.6, row = i / 16 | 0, z = -29 - row * 11, h = 7 + i * 13 % 7 * 2.4 + row * 4; if (Math.abs(x) < 8.6) continue; m.box(8, h, 8, far[i % 4], x, h / 2, z); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -17 + i * 11.5; if (Math.abs(z - 1) > 8.4) m.box(8, 5 + i % 3 * 3, 8, far[(i + 1) % 4], s * 27, 2.5 + i % 3 * 1.5, z); }
      m.mesh(k.solid); const lamps = [-19.4, 19.4].map(x => { const o = new k.T.Mesh(new k.T.BoxGeometry(.8, 1, .5), new k.T.MeshBasicMaterial({ color: 0x5a2420 })); o.position.set(x, 3.4, -3.6); k.group.add(o); return o; }), lane = k.flat(new k.T.PlaneGeometry(44, 3.2).rotateX(-Math.PI / 2), 0xffffff, .3, 0, .035, 1);
      return (dt, t, F) => { const on = F.lane && Math.sin(t * 14) > 0; for (const o of lamps) o.material.color.set(on ? 0xff4a30 : 0x5a2420); lane.visible = !!F.lane; lane.material.opacity = on ? .4 : .18; };
    }
  };

  function view(id) {
    return ctx => {
      const k = kit(ctx), T = k.T, puff = ctx.puff, tone = ctx.tone; let F = null, move = null, t = 0, cam = null, told = {}, clang = 0, rest = 0, late = 0; const on = new Map(), marks = new Map(), pools = [], sticks = [], fallen = [];
      const eye = k.flat(new T.PlaneGeometry(.001, .001), 0, 0); eye.frustumCulled = false; eye.onBeforeRender = (r, s, c) => { cam = c; }; // borrow the camera, to see what blocks the view
      const V = new T.Vector3(), veil = o => { // overhead gear goes see-through when it hangs in front of the fight
        o.getWorldPosition(V); if (!cam) return; const near = V.distanceTo(cam.position) < 17 || [F.g.a, F.g.b].some(f => hides({ body: { position: V }, w: 5, h: 4, d: 5 }, f)); o.traverse(m => { if (m.isMesh) { m.mine = m.mine || m.material; m.material = near ? k.ghost : m.mine; m.castShadow = true; } }); }; k.veil = veil;
      function start(g) {
        F = g.field; const tw = F.twist && F.twist.id; ctx.dim = tw === 'dark' ? ['#070a12', .88] : tw === 'rain' ? ['#5d6b75', .5] : tw === 'heat' ? ['#ff9a3a', .3] : null; move = SCENE[id](k, ctx, F); dress(tw);
        for (const l of F.levers) { const o = new T.Group(); o.position.set(l.x, 0, l.z); k.group.add(o); k.pile().add(k.cyl(.8, .95, .35, 10), 0x2b3138, 0, .17, 0).box(.5, .9, .5, 0x4b5666, 0, .75, 0).mesh(k.solid, o); const h = new T.Mesh(new T.BoxGeometry(.24, 1.8, .24).translate(0, .9, 0), new T.MeshStandardMaterial({ color: YEL, emissive: YEL, emissiveIntensity: .4 })); h.position.y = 1.1; h.castShadow = true; o.add(h); const ball = new T.Mesh(new T.IcosahedronGeometry(.34, 1).translate(0, 1.85, 0), h.material); h.add(ball); const ring = k.flat(k.ring(1.15, 1.4, 32), YEL, .8, l.x, .05, l.z); sticks.push({ l, h, ring }); }
      }
      const tell = (key, a, b) => { if (!told[key]) { told[key] = 1; ctx.say(a, b); } };
      function mark(m) { const key = (m.r ? 'r' + m.r : m.w + 'x' + m.d), list = marks.get(key) || marks.set(key, []).get(key); let o = list.find(q => !q.used); if (!o) { const g = new T.Group(), white = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false }), dark = new T.MeshBasicMaterial({ color: 0x0c1c20, transparent: true, opacity: .4, depthWrite: false }); if (m.r) { g.add(new T.Mesh(k.disc(m.r, 32), dark), new T.Mesh(k.ring(m.r, m.r + .22, 40), white)); } else { g.add(new T.Mesh(new T.PlaneGeometry(m.w, m.d).rotateX(-Math.PI / 2), dark)); for (const s of [-1, 1]) { const a = new T.Mesh(new T.PlaneGeometry(m.w + .4, .2).rotateX(-Math.PI / 2), white), b = new T.Mesh(new T.PlaneGeometry(.2, m.d).rotateX(-Math.PI / 2), white); a.position.z = s * (m.d / 2 + .1); b.position.x = s * (m.w / 2 + .1); g.add(a, b); } } k.group.add(g); o = { g, white }; list.push(o); } o.used = true; o.g.visible = true; o.g.position.set(m.x, .055, m.z); o.white.opacity = m.near ? .55 + .45 * Math.sin(t * 22) : .75; }
      const boom = new T.PointLight(0xffa040, 0, 24, 1.8), lamps = []; k.group.add(boom); let rain = null, told2 = 0; const aim = k.flat(k.ring(.86, 1, 40), YEL, .95, 0, .07, 0); aim.visible = false;
      function dress(tw) {
        const c = new T.Color(); if (tw === 'dark') { ctx.sun.intensity *= .1; ctx.hemi.intensity *= .26; c.set(0x05070d); ctx.fog.color.lerp(c, .88); for (let i = 0; i < 2; i++) { const l = new T.PointLight(0xff7a2f, 0, 13, 1.2); k.group.add(l); lamps.push(l); } }
        if (tw === 'heat') { ctx.sun.intensity *= 1.3; ctx.sun.color.lerp(c.set(0xff9440), .45); ctx.fog.color.lerp(c.set(0xffa050), .4); ctx.hemi.color.lerp(c.set(0xffb070), .4); }
        if (tw === 'rain') { ctx.sun.intensity *= .6; ctx.hemi.intensity *= .9; ctx.hemi.color.lerp(c.set(0x8fa6b8), .5); ctx.fog.color.lerp(c.set(0x5d6b75), .5); const P = []; for (let i = 0; i < 420; i++) { const x = (k.rnd() - .5) * 52, y = k.rnd() * 26, z = (k.rnd() - .5) * 46; for (const h of [0, 26]) P.push(x, y + h, z, x + .08, y + h + 1.1, z); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); rain = new T.LineSegments(q, new T.LineBasicMaterial({ color: 0xd4e8f2, transparent: true, opacity: .42 })); rain.frustumCulled = false; k.group.add(rain); }
      }
      function mood(dt, g) {
        boom.intensity = boom.intensity > .02 ? boom.intensity * Math.exp(-dt * 6) : 0; const tw = F.twist; if (tw && !told2 && g.time > .7 && g.time < 5) { told2 = 1; ctx.say(tw.name, tw.note); }
        if (rain) { rain.position.y = -(t * 34 % 26); if (Math.random() < dt * 40) puff((Math.random() - .5) * 30, .1, (Math.random() - .5) * 24, 1, 0xd4e8f2, 1.4, .12, .2); }
        lamps.forEach((l, i) => { const f = i ? g.b : g.a, h = f.st === 'down' ? 1 : f.heat / 100; l.position.set(f.x + (g.a.x - f.x) * .1, 2.2 * f.c.scale + 1.5, f.z + 1.6 * f.c.scale); l.color.setHSL(.03 + h * .06, 1, .55); l.intensity = (i ? .06 : .45) + 1.1 * h * h; l.distance = 11 + 6 * f.c.scale; });
        if (F.wind && F.wind.s > .1) { const n = F.wind; if (Math.random() < dt * 90 * n.s) { const x = (Math.random() - .5) * 36, z = (Math.random() - .5) * 26; for (let i = 0; i < 4; i++) puff(x + Math.sin(n.a) * i * .8, 1 + Math.random() * .2, z + Math.cos(n.a) * i * .8, 1, 0xffffff, .3, .16, .3); } }
        for (const q of F.puddles) if (q.kind === 'fire' && Math.random() < dt * 34) { const a = Math.random() * 6.3, r = Math.sqrt(Math.random()) * q.r; puff(q.x + Math.sin(a) * r, .3, q.z + Math.cos(a) * r, 1, Math.random() < .6 ? 0xff7a1f : 0xffd23f, .6, .5 * Math.min(1, q.t), .55, 3); }
        const n = F.g.over ? null : F.near(g.a), on = aim.visible = !!n && !g.a.tired; near = n; if (on) { const m = !!n.c, p = m ? n : n.body.position, r = m ? n.r + .7 : Math.max(n.w, n.d) * .56 + .35, e = 1 + Math.sin(t * 9) * .05; aim.position.set(p.x, .08, p.z); aim.scale.set(r * e, 1, r * e); tell('grab', n.c ? 'Grab them' : 'Pick it up', (document.body.classList.contains('touch') ? 'Tap Grab, then tap it again to throw' : 'Press G, then G again to throw')); }
      } let near = null;
      const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
      const hides = (p, f) => { if (!cam) return false; const P = p.body.position; a.copy(cam.position); b.set(f.x, 1.6 * f.c.scale, f.z).sub(a); const L = b.length(); b.divideScalar(L); c.set(P.x, P.y, P.z).sub(a); const s = c.dot(b); if (s < 2 || s > L - f.r * .4) return false; c.addScaledVector(b, -s); return Math.abs(c.y) < p.h * .5 + 1.2 && Math.hypot(c.x, c.z) < Math.max(p.w, p.d) * .5 + f.r * .5; };
      return {
        step(dt, g) {
          if (!F) start(g); t += dt; if (g.over && (rest += dt) < 5) for (late += dt; late >= 1 / 60; late -= 1 / 60) { for (const f of [g.a, g.b]) { f.x += f.px / 60; f.z += f.pz / 60; f.px *= .88; f.pz *= .88; } F.step(1 / 60); } clang = Math.max(0, clang - dt); move(dt, t, F); mood(dt, g);
          const live = new Set();
          for (const p of F.things) {
            live.add(p.id); let o = on.get(p.id); if (!o) { o = MAKE[p.kind](k, p).mesh(p.kind === 'ingot' ? k.hot : k.solid); o.n = 0; o.mine = o.material; on.set(p.id, o); }
            const P = p.body.position, q = p.body.quaternion; o.position.set(P.x, P.y, P.z); o.quaternion.set(q.x, q.y, q.z, q.w); const n = p.dents.length * 9 + p.bend; if (n !== o.n) { o.n = n; bendTo(o, p); }
            if (p.kind !== 'ingot') { const h = p.h > 1.6 && p.kind !== 'tram' && p.held !== g.b && (hides(p, g.a) || hides(p, g.b)); o.material = h ? k.ghost : o.mine; }
          }
          for (const [i, o] of on) if (!live.has(i)) { k.group.remove(o); o.geometry.dispose(); on.delete(i); }
          for (const l of marks.values()) for (const o of l) o.used = false; for (const m of F.marks) mark(m); for (const l of marks.values()) for (const o of l) if (!o.used) o.g.visible = false;
          F.puddles.forEach((q, i) => { let o = pools[i]; if (!o) { o = pools[i] = new T.Group(); o.add(new T.Mesh(k.disc(1, 30), new T.MeshBasicMaterial({ transparent: true, depthWrite: false })), new T.Mesh(k.disc(.62, 24), new T.MeshBasicMaterial({ transparent: true, depthWrite: false }))); o.children[1].position.y = .01; k.group.add(o); } o.visible = true; const u = q.t / q.max, grow = Math.min(1, (q.max - q.t) * 3); o.position.set(q.x, .04, q.z); o.scale.set(q.r * grow, 1, q.r * grow); const [A, B] = o.children; if (q.kind === 'metal' || q.kind === 'fire') { A.material.color.set(0x3a1a14).lerp(k.c1 || (k.c1 = new T.Color(0xff8a1f)), Math.min(1, u * 1.3)); B.material.color.set(0x6a2010).lerp(k.c2 || (k.c2 = new T.Color(0xffe07a)), u); A.material.opacity = B.material.opacity = Math.min(1, u * 4); } else { A.material.color.set(0x4fb6c8); B.material.color.set(0x7fd8e4); A.material.opacity = .6 * Math.min(1, u * 4); B.material.opacity = .35 * Math.min(1, u * 4); } }); for (let i = F.puddles.length; i < pools.length; i++) pools[i].visible = false;
          for (const s of sticks) { const ready = s.l.on; s.h.rotation.z += ((ready ? -.5 : .5) - s.h.rotation.z) * Math.min(1, dt * 9); s.h.material.emissiveIntensity = ready ? .35 + .25 * Math.sin(t * 5) : 0; s.h.material.color.set(ready ? YEL : 0x6b6550); s.ring.visible = ready; }
          for (const o of fallen) if (o.a < 1.5) { o.v += dt * 9 * (.15 + o.a); o.a = Math.min(1.5, o.a + o.v * dt); o.g.rotation.set(o.dz * o.a, 0, -o.dx * o.a); }
        },
        event(e) {
          if (!F || e.t !== 'arena') return; const f = e.f, me = f && f === F.g.a, K = e.kind, p = e.p;
          if (K === 'lava') { puff(e.x, -.3, e.z, 26, 0xffc04a, 11, .5, .9); puff(e.x, .4, e.z, 10, 0xff6a1f, 6, .6, .8); tone('noise', 900, 90, .7, .6); ctx.shake(me ? .5 : .3); ctx.tag(f, 'Lava, +40 heat'); }
          if (K === 'sear') ctx.tag(f, e.q.kind === 'fire' ? 'Burning' : 'Molten metal'); if (K === 'pinned') ctx.tag(f, 'Pinned');
          if (K === 'splash') { puff(e.x, e.y, e.z, Math.min(50, e.n), e.hot ? 0xffb03a : 0xd9fff6, 4 + e.n * .12, .35, .8); tone('noise', e.hot ? 700 : 2600, 180, .5, .3); }
          if (K === 'thud' && e.v > 3 && clang <= 0) { clang = .05; const metal = p.soft, vol = Math.min(.6, e.v * .02 * (1 + e.m * .4)); tone('noise', metal ? 3400 : 700, metal ? 260 : 60, metal ? .22 : .35, vol); if (e.y < 1.2) puff(e.x, .2, e.z, Math.min(8, e.v * .6 | 0), metal ? 0xd8d0c0 : 0xb9ae9d, 3 + e.v * .2, .4, .6); if (e.v * e.m > 6) ctx.shake(Math.min(.4, e.v * e.m * .012)); }
          if (K === 'dent') { puff(e.x, e.y, e.z, 5, 0xffe2a0, 8, .16, .3); if (e.v > 7) tone('noise', 1700, 140, .4, .4); }
          if (K === 'ping') puff(e.x, e.y, e.z, e.d > 20 ? 5 : 1, p.soft ? 0xffe2a0 : 0xd8cdbd, 5, .2, .3);
          if (K === 'smash') { puff(e.x, e.y, e.z, 14, 0xffffff, 9, .3, .4); ctx.shake(.3); tone('noise', 1200, 70, .4, .6); if (me) tell('smash', 'You can throw that', 'Get behind it, face your rival and slam'); }
          if (K === 'topple') { tone('noise', 420, 45, 1.5, .7); ctx.shake(.25); if (p.kind === 'tower') { const g = new T.Group(), m = k.pile(), L = Math.hypot(p.wx, p.wz) || 1; legs(k, m, 0); m.mesh(k.solid, g); g.position.set(p.x, 0, p.z); k.group.add(g); fallen.push({ g, a: .05, v: 0, dx: p.wx / L, dz: p.wz / L }); } }
          if (K === 'shatter') { for (let i = 0; i < 5; i++) puff(e.x + (Math.random() - .5) * p.w, Math.max(.4, e.y * Math.random()), e.z + (Math.random() - .5) * p.d, 8, i % 2 ? 0xd8cdbd : 0xb9ae9d, 8, .9, 1.2); tone('noise', 900, 40, 1.3, .9); ctx.shake(.6); }
          if (K === 'crack' && e.how === 'push') puff(p.x, 1.5, p.z, 6, 0xd8cdbd, 7, .5, .7);
          if (K === 'release') tone('noise', 5000, 900, .12, .4); if (K === 'tip') tone('noise', 300, 700, .8, .35); if (K === 'pour') { tone('noise', 500, 160, 1.2, .5); ctx.shake(.2); }
          if (K === 'lever') { tone('noise', 2400, 500, .14, .4); ctx.tag(f, id === 'harbour' ? 'Crane dropped' : 'Ladle tipped'); }
          if (K === 'struck') { if (me) ctx.shake(.5); tone('noise', 1500, 60, .5, .7); }
          if (K === 'bell') { tone('noise', 6000, 3800, .1, .35); tone('noise', 260, 420, 1.6, .3); tell('tram', 'Tram coming', 'Get off the tracks'); }
          if (K === 'grab') { tone('noise', 2600, 500, .12, .45); if (p.c) ctx.tag(p, 'Grabbed'); } if (K === 'hurl') { tone('noise', 600, 2200, .3, .5); const q = p.c ? p : p.body.position; puff(q.x, p.c ? 2 : q.y, q.z, 8, 0xffffff, 6, .25, .3); }
          if (K === 'slip') ctx.tag(f, 'Broke free'); if (K === 'knocked') ctx.tag(f, 'Knocked away'); if (K === 'shock') { ctx.tag(f, 'Shocked'); puff(e.x, 1.6 * f.c.scale, e.z, 14, 0xbff8ff, 9, .2, .3); tone('noise', 7500, 1800, .3, .45); if (me) ctx.shake(.35); }
          if (K === 'crash') { puff(e.x, e.y, e.z, 16, 0xffe2a0, 9, .3, .4); tone('noise', 1500, 50, .6, .8); ctx.shake(.5); } if (K === 'landed') { puff(e.x, .3, e.z, 14, 0xd8d0c0, 7, .5, .6); tone('noise', 500, 45, .5, .8); ctx.shake(.4); }
          if (K === 'blast') { const s = e.size; boom.position.set(e.x, 3, e.z); boom.intensity = 1.4 + 1.2 * s; for (const [n, c, v, z, l] of [[30, 0xffd766, 17, .7, .5], [26, 0xff7a1f, 11, 1.1, .8], [16, 0x3a3230, 7, 1.5, 1.5]]) puff(e.x, e.y + .4, e.z, n * (.5 + s * .5) | 0, c, v * (.6 + s * .4), z * (.6 + s * .5), l); tone('noise', 1400, 30, 1.1 + s * .6, 1); tone('noise', 6000, 300, .16, .6); ctx.shake(.5 + s * .5); }
          if (K === 'snap') { tone('noise', 3000, 200, .4, .6); puff(e.x, 8, e.z, 16, 0xbff8ff, 9, .25, .5); ctx.say('Live cable in the water', 'Stay out of that corner'); } if (K === 'creak') { tone('noise', 260, 700, 1.1, .5); tell('plates', 'The floor is going', 'Get off the plates that shake'); } if (K === 'sink') { tone('noise', 500, 50, 1, .7); puff(e.x, -.2, e.z, 30, 0xffb03a, 9, .5, .9); ctx.shake(.3); }
          if (K === 'gust') tone('noise', 300, 1100, 1.6, .35); if (K === 'overboard') { puff(e.x, -2.6, e.z, 40, 0xd9fff6, 13, .5, 1); tone('noise', 2200, 140, .7, .6); ctx.shake(me ? .5 : .3); ctx.tag(f, 'Overboard'); }
          if (K === 'tide') ctx.say('The tide is in', 'Everyone cools faster and walks slower'); if (K === 'derail') tell('derail', 'Tram stopped', 'It stays there as cover');
        },
        // the arms reach out for a load, and whoever is held kicks
        pose(v, f, foe, dt) { const n = v.rig.named, on = f.carry ? 1 : 0; v.reach = (v.reach || 0) + (on - (v.reach || 0)) * Math.min(1, dt * 14); if (v.reach > .02) { n.armL.g.rotateX(-1.35 * v.reach); n.armR.g.rotateX(-1.35 * v.reach); } const c = f.carriedBy ? 1 : 0; if (c || f.flung) { v.kicked = 1; v.body.rotation.z = c ? Math.sin(t * 17) * .13 : 0; v.body.rotation.x = f.flung ? -1.2 * Math.sin(Math.PI * (1 - f.air / (f.airs || 1))) : -.12; n.thighL.g.rotateX(Math.sin(t * 15) * .5 - .3); n.thighR.g.rotateX(-Math.sin(t * 15) * .5 - .3); } else if (v.kicked) { v.kicked = 0; v.body.rotation.x = v.body.rotation.z = 0; } },
        // on the rig the sea stays level and the deck leans, so the camera leans with the sea
        cam(c) { if (k.tilt) { c.position.applyQuaternion(k.tilt); c.quaternion.premultiply(k.tilt); } },
        hand(b) { const s = F && F.g.a.carry ? 'Throw' : 'Grab'; if (b.textContent !== s) b.textContent = s; b.classList.toggle('ready', !!(F && (F.g.a.carry || near))); },
        dispose() { for (const m of [k.solid, k.hot, k.lit, k.ghost]) m.dispose(); }
      };
    };
  }
  for (const id in root.Arenas) root.Arenas[id].view = view(id);
})(SCOPE);
/* The last hit, again and slowly. Records where every part was for the last moments of a fight, then plays it back in its own scene from a close camera.
   window.Finale({ THREE, scene, calm }) gives { rec(clock), start({ won, x, z, y, size, from }), step(real, ren, aspect) -> still running, skip(), clear() } */
(function (root) {
  'use strict';
  root.Finale = function (o) {
    const T = o.THREE, scene = o.scene, KEEP = 150, SPAN = 1.7, frames = [], spare = [], ids = new Map(), list = []; let play = null;
    const vis = (m) => { for (let q = m; q; q = q.parent) { if (!q.visible) return false; if (q === scene) return true; } return false; };
    function rec(clock, g) { // g: the fight, so the camera can follow both mechs
      const last = frames[frames.length - 1]; if (last && clock - last.t < .004) return; while (frames.length && (frames.length >= KEEP || clock - frames[0].t > SPAN)) spare.push(frames.shift());
      const f = spare.pop() || { a: new Float32Array(9000), on: new Int32Array(1200), n: 0, inst: [] }; f.t = clock; f.a0 = g.a.x; f.a1 = g.a.z; f.b0 = g.b.x; f.b1 = g.b.z; f.n = 0; f.inst.length = 0;
      (function walk(q) { if (!q.visible) return; if (q.isMesh || q.isLine) {
        let i = ids.get(q); if (i === undefined) { i = list.length; ids.set(q, i); list.push(q); }
        if (q.isInstancedMesh) f.inst.push({ i, m: q.instanceMatrix.array.slice(0, q.count * 16), n: q.count });
        else { if ((f.n + 1) * 12 > f.a.length) { const a = new Float32Array(f.a.length * 2); a.set(f.a); f.a = a; } if (f.n + 1 > f.on.length) { const b = new Int32Array(f.on.length * 2); b.set(f.on); f.on = b; } const e = q.matrixWorld.elements, k = f.n * 12, a = f.a; f.on[f.n++] = i; a[k] = e[0]; a[k + 1] = e[1]; a[k + 2] = e[2]; a[k + 3] = e[4]; a[k + 4] = e[5]; a[k + 5] = e[6]; a[k + 6] = e[8]; a[k + 7] = e[9]; a[k + 8] = e[10]; a[k + 9] = e[12]; a[k + 10] = e[13]; a[k + 11] = e[14]; }
      } for (const c of q.children) walk(c); })(scene);
      frames.push(f);
    }
    function clear() { play = null; frames.length = 0; ids.clear(); list.length = 0; }
    function start(at) { // at.t: when the hit landed
      if (frames.length < 20) return false; const S = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, .1, 400), used = new Set(); S.autoUpdate = false; S.fog = scene.fog;
      for (const f of frames) { for (let k = 0; k < f.n; k++) used.add(f.on[k]); for (const q of f.inst) used.add(q.i); }
      const twin = new Map(); for (const i of used) { const q = list[i], m = q.isInstancedMesh ? new T.InstancedMesh(q.geometry, q.material, q.instanceMatrix.count) : q.isLineSegments ? new T.LineSegments(q.geometry, q.material) : new T.Mesh(q.geometry, q.material); if (q.isInstancedMesh && q.instanceColor) m.instanceColor = q.instanceColor; m.matrixAutoUpdate = false; m.castShadow = q.castShadow; m.receiveShadow = q.receiveShadow; m.renderOrder = q.renderOrder; m.frustumCulled = q.frustumCulled; m.visible = false; S.add(m); twin.set(i, m); }
      scene.traverse(q => { if (!q.isLight || !vis(q)) return; const l = q.clone(); l.matrixAutoUpdate = false; l.matrixWorld.copy(q.matrixWorld); S.add(l); if (l.target) { const g = new T.Object3D(); g.matrixAutoUpdate = false; g.matrixWorld.copy(q.target.matrixWorld); l.target = g; S.add(g); } });
      const own = f => at.lost === 'a' ? [f.a0, f.a1, f.b0, f.b1] : [f.b0, f.b1, f.a0, f.a1]; at.size = Math.max(.85, at.size); { const f = frames.reduce((a, b) => Math.abs(b.t - at.t) < Math.abs(a.t - at.t) ? b : a), o = own(f); at.x = o[0]; at.z = o[1]; at.from = { x: o[2], z: o[3] }; }
      play = { own, S, cam, twin, at, time: 0, clock: frames[0].t, end: frames[frames.length - 1].t, i: 0, live: new Set() }; pickAngle(); return true;
    }
    // the side of the fight with the clearest view
    function pickAngle() {
      const { at, twin } = play, F = frames.reduce((a, b) => Math.abs(b.t - at.t) < Math.abs(a.t - at.t) ? b : a); put(F, F, 0); const ray = new T.Raycaster(), from = new T.Vector3(at.x, at.y * .55, at.z), dir = new T.Vector3(), R = 5.2 * at.size + 4.5, base = Math.atan2(at.x - at.from.x, at.z - at.from.z); let best = null, score = -9;
      const near = [...twin.values()].filter(m => { if (!m.visible || !m.geometry || m.isInstancedMesh || m.material.transparent || m.material.depthWrite === false) return false; if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); return m.geometry.boundingSphere.radius * m.matrixWorld.getMaxScaleOnAxis() > .9; });
      play.near = near; for (const d of [1.35, -1.35, .9, -.9, 1.9, -1.9, 2.5, -2.5]) { const a = base + d; dir.set(Math.sin(a), .42, Math.cos(a)).normalize(); ray.set(from, dir); ray.near = 1.3 * at.size + .6; ray.far = R + 3; const h = ray.intersectObjects(near, false)[0], s = (h ? h.distance / R - 1.2 : 1) - Math.abs(Math.abs(d) - 1.35) * .25; if (s > score) { score = s; best = a; play.far = h ? Math.max(2.6 * at.size + 1, h.distance - .8) : R; } }
      play.a = best;
    }
    function put(A, B, u) {
      const { twin, live } = play, was = new Set(live); live.clear(); const same = A.n === B.n; let ok = same; if (same) for (let k = 0; k < A.n; k += 7) if (A.on[k] !== B.on[k]) { ok = false; break; }
      for (let k = 0; k < A.n; k++) { const i = A.on[k], m = twin.get(i), e = m.matrixWorld.elements, p = k * 12, a = A.a, b = ok && B.on[k] === i ? B.a : A.a, L = q => a[p + q] + (b[p + q] - a[p + q]) * u; e[0] = L(0); e[1] = L(1); e[2] = L(2); e[3] = 0; e[4] = L(3); e[5] = L(4); e[6] = L(5); e[7] = 0; e[8] = L(6); e[9] = L(7); e[10] = L(8); e[11] = 0; e[12] = L(9); e[13] = L(10); e[14] = L(11); e[15] = 1; m.visible = true; live.add(i); }
      for (const q of A.inst) { const m = twin.get(q.i); m.instanceMatrix.array.set(q.m); m.instanceMatrix.needsUpdate = true; m.count = q.n; m.visible = true; live.add(q.i); } for (const i of was) if (!live.has(i)) twin.get(i).visible = false;
    }
    function step(real, ren, aspect) {
      if (!play) return false; const { at, cam, S } = play; play.time += real; const away = play.clock - at.t, speed = away < -.42 ? .9 : away < .5 ? .24 : .6; play.clock += real * speed;
      if (play.clock >= play.end - .01 || play.time > 6) { end(); return false; }
      while (play.i < frames.length - 2 && frames[play.i + 1].t <= play.clock) play.i++; const A = frames[play.i], B = frames[Math.min(frames.length - 1, play.i + 1)]; put(A, B, Math.max(0, Math.min(1, (play.clock - A.t) / Math.max(.001, B.t - A.t))));
      { const p = play.own(A), q = play.own(B), u = Math.max(0, Math.min(1, (play.clock - A.t) / Math.max(.001, B.t - A.t))); at.x = p[0] + (q[0] - p[0]) * u; at.z = p[1] + (q[1] - p[1]) * u; at.from.x = p[2] + (q[2] - p[2]) * u; at.from.z = p[3] + (q[3] - p[3]) * u; }
      const k = Math.min(1, play.time / 3.4), e = k * k * (3 - 2 * k), a = play.a + (o.calm ? 0 : (e - .5) * .35), d = play.far * (1.12 - .28 * e) * Math.max(1, .95 / aspect), y = at.y * .55; cam.aspect = aspect; cam.position.set(at.x + Math.sin(a) * d * .92, y + d * (.34 - .1 * e), at.z + Math.cos(a) * d * .92); cam.lookAt(at.x, y + .2 * at.size, at.z); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); clearSight(); ren.render(S, cam); return true;
    }
    // props standing between the camera and the two mechs are left out of the picture
    const RAY = new T.Raycaster(), A0 = new T.Vector3(), B0 = new T.Vector3(), C0 = new T.Vector3();
    function clearSight() {
      const { cam, at, near } = play, gone = play.gone || (play.gone = new Set()); A0.setFromMatrixPosition(cam.matrixWorld);
      if ((play.n = (play.n || 0) + 1) % 4 === 1) for (const [x, y, z] of [[at.x, at.y * .2, at.z], [at.x, at.y * .55, at.z], [at.x, at.y * .95, at.z], [(at.x + at.from.x) / 2, at.y * .3, (at.z + at.from.z) / 2], [at.from.x, at.y * .5, at.from.z]]) {
        const d = B0.set(x, y, z).sub(A0).length(); RAY.set(A0, B0.normalize()); RAY.near = 0; RAY.far = d - .3;
        for (const h of RAY.intersectObjects(near, false)) { const m = h.object, g = m.geometry.boundingSphere, c = C0.copy(g.center).applyMatrix4(m.matrixWorld), r = g.radius * m.matrixWorld.getMaxScaleOnAxis(); if (r < 11 && Math.hypot(c.x - at.x, c.z - at.z) > 1.2 * at.size && Math.hypot(c.x - at.from.x, c.z - at.from.z) > 1.2 * at.size) gone.add(m); }
      }
      for (const m of gone) m.visible = false;
    }
    function end() { if (!play) return; for (const [i, m] of play.twin) { const q = list[i]; let r = q; while (r.parent) r = r.parent; if (r !== scene) q.geometry.dispose(); if (m.isInstancedMesh) m.dispatchEvent({ type: 'dispose' }); } play.S.traverse(l => { if (l.shadow && l.shadow.map) { l.shadow.map.dispose(); l.shadow.map = null; } }); clear(); }
    return { rec, start, step, clear, skip: end, get on() { return !!play; } };
  };
})(SCOPE);
if (typeof window !== 'undefined') { window.Arenas = SCOPE.Arenas; window.ArenaWorld = SCOPE.ArenaWorld; window.Finale = SCOPE.Finale; } else { globalThis.__arenas = SCOPE.Arenas; Object.defineProperty(SCOPE.Arenas, 'physics', { value: SCOPE.ArenaWorld }); } })();
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.__arenas;
