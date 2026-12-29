/* Giant Hunts. Built from giant-hunts/play by build.js: edit the parts, not this file. */
(() => {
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

  // ../w/node_modules/cannon-es/dist/cannon-es.js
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

(window.Modes = window.Modes || {}).hunt = { name: 'Giant hunts', open(HOST) {
/* Giant Hunts: the place. Scene, the Casting Yard, rigid bodies, particles and sound. One unit is one metre. */
const T = HOST.T, Mechs = HOST.Mechs, C = CANNON, D = Math.PI / 180, G = 9.81;
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), rnd = (a, b) => a + Math.random() * (b - a), UP = V(0, 1, 0);
const World = (() => {
  const W = { time: 0, shake: 0, bodies: [], tanks: [], solids: [], pools: [], quality: 1 };
  const ren = W.ren = HOST.ren;
  const scene = W.scene = new T.Scene(), sky = L => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); L.forEach((q, i) => g.addColorStop([0, .4, .6][i], q)); x.fillStyle = g; x.fillRect(0, 0, 4, 256); return new T.CanvasTexture(c); }; W.cam = new T.PerspectiveCamera(55, 1, .5, 1400);
  scene.fog = new T.Fog(0xf0a98a, 170, 640);
  const hemi = new T.HemisphereLight(0xffe0d0, 0x3b7f80, .8); scene.add(hemi);
  const sun = W.sun = new T.DirectionalLight(0xfff0d8, 1.15), SUN = V(-150, 200, 140); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -115, right: 115, top: 115, bottom: -115, near: 20, far: 560 }); sun.shadow.bias = -.0007; sun.shadow.normalBias = .35; scene.add(sun, sun.target);
  W.light = p => { const q = 230 / 2048 * 8; sun.target.position.set(Math.round(p.x / q) * q, 20, Math.round(p.z / q) * q); sun.position.copy(sun.target.position).add(SUN); };
  const M = {}, mat = (c, o) => M[c + JSON.stringify(o || 0)] ??= new T.MeshStandardMaterial({ color: c, roughness: .8, metalness: .05, flatShading: true, ...o }); W.mat = mat;
  const HOT = { emissive: '#ff5a12', emissiveIntensity: 1.3 };

  /* ---- places. Each one is built the first time it is needed, and only one is there at a time ---- */
  const AR = {}, PLAN = {}; let cur = null;
  W.load = id => {
    if (cur && cur.id === id) return; if (cur) { cur.g.visible = false; for (const b of cur.bodies) phys.removeBody(b); }
    const old = AR[id]; if (old) { cur = old; for (const b of cur.bodies) phys.addBody(b); } else { cur = AR[id] = { id, g: new T.Group(), bodies: [], solids: [] }; scene.add(cur.g); PLAN[id](cur); }
    cur.g.visible = true; W.solids = cur.solids; Object.assign(W, { arena: id, pit: [], CH: [], floor: null, tide: null, wet: null, swim: null, docks: null, ships: null, level: null, onQuay: null }, cur.set); scene.background = cur.sky; scene.fog.color.set(cur.fog[0]); scene.fog.near = cur.fog[1]; scene.fog.far = cur.fog[2]; hemi.color.set(cur.hemi[0]); hemi.groundColor.set(cur.hemi[1]); sun.color.set(cur.hemi[2]); hemi.intensity = .8;
  };
  W.skies = () => Object.values(AR).map(a => a.sky);
  // takes a thing out for good and frees its shapes
  W.toss = o => { if (!o) return; o.parent?.remove(o); o.traverse(x => x.geometry && x.geometry.dispose()); };

  /* ---- rigid bodies ---- */
  const phys = W.phys = new C.World({ gravity: new C.Vec3(0, -G, 0), allowSleep: true }); phys.broadphase = new C.SAPBroadphase(phys); phys.solver.iterations = 14; phys.defaultContactMaterial.friction = .55; phys.defaultContactMaterial.restitution = .12; phys.defaultContactMaterial.contactEquationStiffness = 5e7; phys.defaultContactMaterial.contactEquationRelaxation = 4;
  // groups: 1 ground, 2 loose things, 4 the giant
  const still = (x, y, z, hx, hy, hz) => { const b = new C.Body({ mass: 0, shape: new C.Box(new C.Vec3(hx, hy, hz)), position: new C.Vec3(x, y, z), collisionFilterGroup: 1, collisionFilterMask: 2 }); phys.addBody(b); cur.bodies.push(b); return b; };
  W.block = (x, y, z, w, h, d, c, o) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(c, o)); m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; cur.g.add(m); return m; };
  const solid = (x, y, z, w, h, d, c, o) => { const m = W.block(x, y, z, w, h, d, c, o); const b = still(x, y + h / 2, z, w / 2, h / 2, d / 2); cur.solids.push({ body: b, half: V(w / 2, h / 2, d / 2), mesh: m }); return m; };
  // a loose body: the mesh follows it. Mass is in tonnes
  W.loose = (mesh, shape, mass, o = {}) => {
    const b = new C.Body({ mass, shape, position: new C.Vec3(...mesh.position.toArray()), quaternion: new C.Quaternion(mesh.quaternion.x, mesh.quaternion.y, mesh.quaternion.z, mesh.quaternion.w), collisionFilterGroup: 2, collisionFilterMask: o.mask ?? 7, linearDamping: .02, angularDamping: .06, sleepSpeedLimit: .5, sleepTimeLimit: .8 });
    const half = o.half || V(shape.halfExtents.x, shape.halfExtents.y, shape.halfExtents.z), r = { mesh, body: b, half, size: half.length() * 2, mass, born: W.time, quiet: 0, ...o };
    b.addEventListener('collide', e => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v < 3 || W.time < r.quiet) return; r.quiet = W.time + .35; const p = e.contact.bi === b ? e.contact.ri : e.contact.rj, q = V(b.position.x + p.x, b.position.y + p.y, b.position.z + p.z), big = clamp(v * r.size / 260, .1, 1.6); W.later.push(() => W.thud(q, big, true)); });
    phys.addBody(b); W.bodies.push(r); if (o.asleep) b.sleep(); return r;
  };
  W.later = [];
  W.drop = r => { phys.removeBody(r.body); W.toss(r.mesh); W.bodies.splice(W.bodies.indexOf(r), 1); };
  W.push = (p, radius, speed, up = .5) => { // a blow through the ground: everything loose nearby jumps
    for (const r of W.bodies) { const d = Math.hypot(r.body.position.x - p.x, r.body.position.z - p.z); if (d > radius || r.fixed) continue; const k = (1 - d / radius) * speed; r.body.wakeUp(); r.body.velocity.x += (r.body.position.x - p.x) / (d || 1) * k * .5; r.body.velocity.z += (r.body.position.z - p.z) / (d || 1) * k * .5; r.body.velocity.y += k * up; r.body.angularVelocity.x += rnd(-1, 1) * k * .04; r.body.angularVelocity.z += rnd(-1, 1) * k * .04; }
  };

  /* ---- the yard: 240 x 200, three pits, two channels, three tanks ---- */
  const PIT = [[-75, 45], [0, 62], [75, 45]], PW = 17, PD = 22, DEEP = W.deep = 9.5;
  W.inPit = (x, z, pad = 0) => W.pit.find(p => Math.abs(x - p[0]) < PW - pad && Math.abs(z - p[1]) < PD - pad);
  const yardGround = (x, z) => W.inPit(x, z) ? -DEEP : 0;
  PLAN.yard = A0 => { W.pit = PIT;
  {
    const s = new T.Shape([[-450, -450], [450, -450], [450, 450], [-450, 450]].map(p => new T.Vector2(...p)));
    for (const [x, z] of PIT) s.holes.push(new T.Path([[x - PW, -z - PD], [x + PW, -z - PD], [x + PW, -z + PD], [x - PW, -z + PD]].map(p => new T.Vector2(...p))));
    const f = new T.Mesh(new T.ShapeGeometry(s).rotateX(-Math.PI / 2), mat('#38868a')); f.receiveShadow = true; cur.g.add(f);
    const line = new T.MeshBasicMaterial({ color: '#2f7478' }); for (let i = -5; i <= 5; i++) for (const [w, d, x, z] of [[.5, 196, i * 23.6, 0], [236, .5, 0, i * 19.4]]) { const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), line); m.position.set(x, .03, z); let clear = !PIT.some(p => w < 1 ? Math.abs(x - p[0]) < PW : Math.abs(z - p[1]) < PD); if (clear) cur.g.add(m); }
    for (const [x, z] of PIT) {
      W.block(x, -DEEP - 1, z, PW * 2, 1, PD * 2, '#1d4a4e');
      for (const s of [1, -1]) { W.block(x + s * (PW + .5), -DEEP, z, 1, DEEP, PD * 2, '#275f63'); W.block(x, -DEEP, z + s * (PD + .5), PW * 2, DEEP, 1, '#275f63'); W.block(x + s * (PW + .9), 0, z, 1.8, .7, PD * 2 + 3.6, '#e8b04a'); W.block(x, 0, z + s * (PD + .9), PW * 2, .7, 1.8, '#e8b04a'); }
    }
    // floor for loose things: tiles around the pits, and the pit floors
    const xs = [-450, ...PIT.flatMap(p => [p[0] - PW, p[0] + PW]).sort((a, b) => a - b), 450], zs = [...new Set([-450, ...PIT.flatMap(p => [p[1] - PD, p[1] + PD]), 450])].sort((a, b) => a - b);
    for (let i = 1; i < xs.length; i++) for (let k = 1; k < zs.length; k++) { const x = (xs[i] + xs[i - 1]) / 2, z = (zs[k] + zs[k - 1]) / 2, deep = W.inPit(x, z); still(x, (deep ? -DEEP : 0) - 15, z, (xs[i] - xs[i - 1]) / 2, 15, (zs[k] - zs[k - 1]) / 2); }
  }
  const CH = W.CH = [[-46, 1], [46, 1]], CZ = [-60, 14]; // molten channels, open on the giant's side of the yard
  for (const [x] of W.CH) { W.block(x, .05, -23, 7, .5, 74, '#ff6a1c', HOT); for (const s of [1, -1]) W.block(x + s * 4.3, 0, -23, 1.6, 1.5, 76, '#7d8a88'); W.block(x, 0, 15, 10, 1.5, 1.6, '#7d8a88'); solid(x, 1.3, -24, 13, 1, 11, '#dfe5e0'); }
  const onChannel = p => p.y < 1.2 && W.CH.some(([x]) => Math.abs(p.x - x) < 3.6 && p.z > CZ[0] && p.z < CZ[1]);
  for (const s of [1, -1]) { solid(s * 142, 0, -20, 46, 46, 240, '#8a4a45'); W.block(s * 142, 46, -20, 32, 8, 240, '#6d3a37'); for (let i = 0; i < 4; i++) stack(s * 146, 50, -95 + i * 48, 44); for (let i = 0; i < 9; i++) W.block(s * 118.8, 12, -120 + i * 25, .8, 12, 9, '#ffcf8a', { emissive: '#ff9a4a', emissiveIntensity: .5 }); }
  solid(0, 0, -125, 240, 38, 40, '#7b433f'); for (let i = 0; i < 5; i++) stack(-90 + i * 45, 38, -128, 52); for (let i = 0; i < 8; i++) W.block(-87 + i * 25, 10, -104.8, 12, 10, .8, '#ffcf8a', { emissive: '#ff9a4a', emissiveIntensity: .5 });
  function stack(x, y, z, h) { const m = new T.Mesh(new T.CylinderGeometry(4.4, 6, h, 14), mat('#d8d2c4')); m.position.set(x, y + h / 2, z); cur.g.add(m); const b = new T.Mesh(new T.CylinderGeometry(4.75, 4.95, 5, 14), mat('#a8463c')); b.position.set(x, y + h * .85, z); cur.g.add(b); }
  for (let i = 0; i < 16; i++) W.block(-300 + i * 40, 0, 190 + (i * 37) % 60, 30, 22 + (i * 29) % 40, 26, i % 2 ? '#9c5a52' : '#b56b5e'); // the town behind you
  { const r = '#f0ebe0'; for (let i = 0; i < 24; i++) { W.block(-115 + i * 10, 0, 99, 1, 4, 1, '#e4553f'); } W.block(0, 3, 99, 232, .8, .5, r); }

  /* ---- things that can be thrown about ---- */
  const reset = () => {
    for (const [x, z, r] of [[-38, 78, 10], [38, 82, -14], [-106, 74, 30], [106, 14, 0], [-106, 4, 0], [22, 26, 20], [-24, 24, -12]]) for (let i = 0; i < 3; i++) { const m = new T.Mesh(new T.BoxGeometry(15 - i * .8, 3.2, 9), mat(i % 2 ? '#9aa5a1' : '#7f8b89')); m.position.set(x + rnd(-.4, .4), 1.6 + i * 3.21, z); m.rotation.y = (r + i * 3) * D; m.castShadow = m.receiveShadow = true; scene.add(m); W.loose(m, new C.Box(new C.Vec3(7.5 - i * .4, 1.6, 4.5)), 900, { slab: true, asleep: true }); }
    for (const [x, z] of [[-88, -48], [88, -48], [0, -84]]) tank(x, z);
  };
  function tank(x, z) {
    const g = new T.Group(); g.position.set(x, 18, z); const add = (geo, c, px, py, pz) => { const m = new T.Mesh(geo, mat(c)); m.position.set(px, py, pz); m.castShadow = m.receiveShadow = true; g.add(m); };
    for (const a of [1, -1]) for (const b of [1, -1]) add(new T.BoxGeometry(2, 20, 2), '#54666a', a * 7.5, -8, b * 7.5); add(new T.CylinderGeometry(11, 11, 16, 16), '#4aa9c4', 0, 10, 0); add(new T.CylinderGeometry(2, 11.8, 5, 16), '#dfe5e0', 0, 20.5, 0); add(new T.CylinderGeometry(11.4, 11.4, 1.4, 16), '#dfe5e0', 0, 4, 0); scene.add(g);
    const r = W.loose(g, new C.Box(new C.Vec3(9.5, 18, 9.5)), 1500, { asleep: true, tank: true, hp: 60, fixed: true, home: V(x, 0, z) }); r.body.type = C.Body.STATIC; r.body.updateMassProperties(); W.tanks.push(r);
  }
  Object.assign(A0, { sky: sky(['#e8695f', '#f7a88f', '#ffd9b8']), fog: ['#f0a98a', 170, 640], hemi: ['#ffe0d0', '#3b7f80', '#fff0d8'], set: { pit: PIT, CH, ground: yardGround, onChannel, clear: reset, box: { x0: -118, x1: 118, z0: -98, z1: 98 }, view: [-112, 112, -92, 150] } }); };
  W.reset = () => { for (const r of [...W.bodies]) W.drop(r); W.tanks.length = 0; for (const p of W.pools) W.toss(p.mesh); W.pools.length = 0; W.clear(); };
  /* ---- the dry docks: quays at 0, the sea at -5, the bottom at -40. Two docks, each with a gate that lies on the bottom until it is raised ---- */
  const SEA = W.SEA = -5, BED = W.BED = -40, QX0 = -163, QX1 = 163, QZ0 = -20, QZ1 = 190;
  PLAN.docks = A0 => {
    const DK = [-1, 1].map(s => ({ s, x: s * 75, level: SEA, want: SEA, gate: 0, v: 0, state: 'open', t: 0 })), HW = 32, END = 110;
    const quay = (x0, x1, z0, z1, y = 0, c = '#8b968f') => solid((x0 + x1) / 2, BED, (z0 + z1) / 2, x1 - x0, y - BED, z1 - z0, c);
    quay(QX0, -107, QZ0, END); quay(-43, 43, QZ0, END); quay(107, QX1, QZ0, END); quay(QX0, QX1, END, QZ1);
    for (const [x0, x1, z] of [[QX0, -107, QZ0], [-43, 43, QZ0], [107, QX1, QZ0]]) W.block((x0 + x1) / 2, 0, z + 1, x1 - x0, .9, 1.6, '#e8b04a');
    for (const d of DK) {
      for (let i = 0; i < 3; i++) quay(d.x - HW, d.x + HW, END - 8 * (i + 1), END - 8 * i, -10 * (i + 1), i % 2 ? '#76827b' : '#818d85'); // the stepped end of a real dry dock
      for (const s of [1, -1]) { W.block(d.x + s * (HW + .8), 0, (QZ0 + END) / 2, 1.6, .9, END - QZ0, '#e8b04a'); for (let i = 0; i < 6; i++) W.block(d.x + s * (HW - .25), -36, 5 + i * 14, .5, 34, 2, '#8d9a92'); } W.block(d.x, 0, END + .8, HW * 2, .9, 1.6, '#e8b04a');
      const g = d.piv = new T.Group(); g.position.set(d.x, BED + 1, QZ0 + 3); cur.g.add(g); const add = (w, h, t, x, y, z, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, t), mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); }; add(HW * 2 - .6, 40, 3, 0, 20, 0, '#e8a33a'); for (let i = 0; i < 5; i++) add(3, 38, 2, -24 + i * 12, 20, -2, '#c98525'); add(HW * 2 - .6, 1.6, 4.4, 0, 39.6, 0, '#e9e4d6');
      d.body = still(d.x, BED - 30, QZ0 + 3, HW, 20, 1.6); d.solid = { body: d.body, half: V(HW, 20, 1.6) }; cur.solids.push(d.solid);
      d.water = new T.Mesh(new T.PlaneGeometry(HW * 2, END - QZ0 - 3, 8, 14).rotateX(-Math.PI / 2), null); d.water.position.set(d.x, SEA, (END + QZ0 + 3) / 2);
      // the switch, on the middle quay beside the gate
      const lx = d.s * 31; W.block(lx, 0, 4, 5, 3.4, 4, '#5a676b'); const lv = d.lever = new T.Group(); lv.position.set(lx, 3.2, 4); cur.g.add(lv); { const m = new T.Mesh(new T.BoxGeometry(.8, 6, .8), mat('#e9e4d6')), k = new T.Mesh(new T.IcosahedronGeometry(1.3, 0), mat('#ff5b45', { emissive: '#ff3a1c', emissiveIntensity: .6 })); m.position.y = 3; k.position.y = 6.4; m.castShadow = true; lv.add(m, k); } d.at = V(lx, 5, 4);
      solid(d.s * 37, 0, -11, 9, 11, 11, '#e9e4d6'); W.block(d.s * 37, 11, -11, 11, 2, 13, '#d4574a'); W.block(d.s * 37, 6, -5.2, 6, 2.6, .5, '#2f4750');
    }
    /* sea */
    const wm = new T.MeshStandardMaterial({ color: '#2b8a97', roughness: .28, metalness: .1, flatShading: true, transparent: true, opacity: .88 }), deep = new T.MeshStandardMaterial({ color: '#2b8a97', roughness: .3, flatShading: true });
    W.block(0, BED - 2, 100, 1600, 2, 1600, '#1f5a66').castShadow = false; for (const d of DK) { d.water.material = wm; d.water.receiveShadow = true; cur.g.add(d.water); }
    const sea = new T.Mesh(new T.PlaneGeometry(560, 260, 44, 22).rotateX(-Math.PI / 2), wm); sea.position.set(20, SEA, QZ0 - 130); sea.receiveShadow = true; cur.g.add(sea); const flat = (x, z, w, d) => { const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), deep); m.position.set(x, SEA - .3, z); cur.g.add(m); }; flat(0, -640, 1700, 720.5); flat(-555, 10, 590, 580); flat(575, 10, 550, 580); flat(-211, 85, 98, 210); flat(231, 85, 138, 210); for (const d of DK) flat(d.x, QZ0 + 1, HW * 2, 3);
    const base = [sea, ...DK.map(d => d.water)].map(m => ({ m, p: m.geometry.attributes.position, a: m.geometry.attributes.position.array.slice(), k: m === sea ? 1 : .35 }));
    /* harbour wall with a barred gap, cranes, sheds */
    const WALL = W.WALL = 226; quayWall(WALL, -330, -98); quayWall(WALL, -24, 230); function quayWall(x, z0, z1) { solid(x + 8, BED, (z0 + z1) / 2, 16, 47, z1 - z0, '#8d9a98'); W.block(x + 8, 7, (z0 + z1) / 2, 18, 1.4, z1 - z0, '#a9b4ae'); }
    for (const [z, c, e] of [[-102, '#4fc56a', '#2f9a4a'], [-20, '#e0483a', '#d03020']]) { const m = new T.Mesh(new T.CylinderGeometry(3, 4, 24, 12), mat('#e9e4d6')); m.position.set(WALL + 8, 20, z); m.castShadow = true; const t = new T.Mesh(new T.CylinderGeometry(2.4, 3.2, 5, 12), mat(c, { emissive: e, emissiveIntensity: .9 })); t.position.set(WALL + 8, 34, z); cur.g.add(m, t); } for (let i = 0; i < 3; i++) W.block(WALL + 6, -8 + i * 5, -61, 3, 2.6, 74, i % 2 ? '#e9e4d6' : '#d4574a'); // the boom across the gap
    for (const s of [-1, 1]) { const x = s * 138, z = 46; for (const a of [1, -1]) for (const b of [1, -1]) solid(x + a * 8, 0, z + b * 7, 2, 44, 2, '#d4574a'); solid(x, 44, z, 20, 4, 18, '#d4574a'); W.block(x, 48, z, 9, 7, 9, '#e9e4d6'); solid(x - s * 6, 55, z, 50, 3, 3.4, '#d4574a'); W.block(x - s * 26, 38, z, .5, 17, .5, '#33393c'); W.block(x - s * 26, 34, z, 3, 4, 3, '#e8a33a'); }
    for (let i = 0; i < 7; i++) solid(-140 + i * 47, 0, 178, 40, 20 + (i * 29) % 26, 22, i % 2 ? '#7f9298' : '#90a3a6'); for (let i = 0; i < 9; i++) W.block(-330 + i * 84, BED, 300 + (i * 37) % 60, 60, 70 + (i * 31) % 40, 40, '#87a0a6');
    const CC = ['#d4574a', '#e8a33a', '#3f7f8c', '#e9e4d6']; let nth = 0;
    const box = (x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(6, 5, 13), mat(CC[nth++ % 4])); m.position.set(x, y + 2.5, z); m.castShadow = m.receiveShadow = true; scene.add(m); W.loose(m, new C.Box(new C.Vec3(3, 2.5, 6.5)), 24, { asleep: true, float: true, slab: true }); };
    const clear = () => { nth = 0; waves.length = 0; for (const w of crest) w.visible = false; for (const d of DK) Object.assign(d, { level: SEA, want: SEA, gate: 0, v: 0, state: 'open', t: 0 }); for (const [x, z] of [[-130, 82], [-130, 14], [2, 104], [-10, 36], [130, 82], [130, 14], [-62, 134], [64, 136], [-124, 128], [126, 130]]) { box(x - 3.2, 0, z); box(x + 3.2, 0, z); box(x, 5.02, z); } };
    /* a wave: a moving ridge of water that runs up over the quay */
    const waves = [], crest = [0, 1].map(() => { const s = new T.Shape([[-9, 0], [-5, 3.4], [-1.5, 6.4], [2.4, 7.2], [3.4, 5.6], [2.2, 3], [3.6, 0]].map(p => new T.Vector2(...p))), g = new T.ExtrudeGeometry(s, { depth: 340, steps: 26, bevelEnabled: false }); g.translate(0, 0, -170); g.rotateY(-Math.PI / 2); const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: '#56b5bf', roughness: .3, flatShading: true, transparent: true, opacity: .9 })), f = new T.Mesh(new T.BoxGeometry(340, 1.1, 2.6), mat('#eef6f2')); f.position.set(0, 7, 2.4); m.add(f); m.visible = false; cur.g.add(m); return m; });
    W.wave = () => { const m = crest.find(c => !c.visible); if (!m) return; m.visible = true; m.position.set(0, SEA - 7, -42); waves.push({ m, z: -42, k: 1, hit: false, seen: new Set() }); W.sound('splash', V(0, 0, -40), 1.8); };
    const lap = (x, z, t) => Math.sin(x * .061 + t * 1.1) * .55 + Math.sin(z * .083 - t * .9 + x * .02) * .5;
    const dockAt = (x, z) => z > QZ0 + 3 && z < END ? DK.find(d => Math.abs(x - d.x) <= HW) : null, onQuay = (x, z) => x > QX0 && x < QX1 && z > QZ0 && z < QZ1 && !(z < END && DK.some(d => Math.abs(x - d.x) < HW)), level = (x, z) => { const d = dockAt(x, z); return d ? d.level : SEA; };
    const float = () => Math.min(5, (W.size || 9) * .5), low = (x, z) => Math.max(BED, level(x, z) - float());
    const tide = dt => {
      const t = W.time; for (const b of base) { const L = b.p.array; for (let i = 0; i < L.length; i += 3) L[i + 1] = lap(b.a[i] + b.m.position.x, b.a[i + 2] + b.m.position.z, t) * b.k; b.p.needsUpdate = true; }
      for (const d of DK) {
        d.t += dt; if (d.state === 'closing') { d.gate = Math.min(1, d.gate + dt / 3.4); if (Math.random() < dt * 20) W.foam(V(d.x + rnd(-HW, HW), SEA, QZ0 - rnd(0, 40) * (1 - d.gate)), 1); if (d.gate >= 1) { d.state = 'shut'; d.t = 0; W.thud(V(d.x, SEA, QZ0), .8); W.onGate?.('shut', d); } }
        else if (d.state === 'shut' && !d.flood) { if (d.level > BED + 1) { d.level = Math.max(BED + .6, d.level - dt * 2.9); if (d.level <= BED + .7) W.onGate?.('dry', d); if (Math.random() < dt * 3) W.sound('splash', V(d.x, d.level, 10), .5); } }
        else if (d.state === 'fall') { d.v += 1.5 * Math.cos((d.gate - .06) * Math.PI / 2) * dt; d.gate -= d.v * dt; if (d.gate <= 0) { d.gate = 0; d.v = 0; d.state = 'broken'; d.t = 0; W.thud(V(d.x, SEA, QZ0 - 30), 1.4); } }
        else if (d.state === 'broken' && d.t > 22) { d.state = 'open'; W.onGate?.('ready', d); }
        if ((d.flood || d.state === 'fall' && d.gate < .85 || d.state === 'broken' || d.state === 'open') && d.level < SEA) { const was = d.level; d.level = Math.min(SEA, d.level + dt * 13); if (Math.random() < dt * 40) W.foam(V(d.x + rnd(-HW, HW), d.level + 1, QZ0 + 5 + rnd(0, 60)), 2.4); if (Math.random() < dt * 4) W.sound('splash', V(d.x, d.level, 10), 1.4); if (d.level >= SEA && d.flood) d.flood = false; }
        d.water.position.y = d.level; d.water.visible = d.level > BED + .7; const a = (1 - ease(d.gate)) * -Math.PI / 2; d.piv.rotation.x = a; d.body.position.set(d.x, BED + 1 + Math.cos(a) * 20, QZ0 + 3 + Math.sin(a) * 20); d.body.quaternion.setFromEuler(a, 0, 0); d.lever.rotation.z += ((d.state === 'open' ? -.5 : .5) * d.s - d.lever.rotation.z) * Math.min(1, dt * 7);
      }
      for (const w of [...waves]) { w.z += dt * 27; if (w.z > 70) w.k -= dt * .8; const y = w.z < QZ0 - 4 ? SEA - 7 + 7 * ease((w.z + 42) / 16) : -1.2; w.m.position.set(0, mix(w.m.position.y, y, Math.min(1, dt * 9)) - (1 - w.k) * 8 * dt * 6, w.z); if (Math.random() < dt * 60) W.puff({ p: V(rnd(-160, 160), w.m.position.y + 7, w.z + 4), v: V(0, 2, 24), s: rnd(.7, 1.5), l: rnd(.4, .7), c: '#eef6f2', g: G }); for (const r of W.bodies) if (!w.seen.has(r) && Math.abs(r.body.position.z - w.z - 2) < 5 && r.body.position.y < 7 && r.body.position.y > -9 && w.k > .3 && r.mass < 400) { w.seen.add(r); r.body.wakeUp(); r.body.velocity.z += 15; r.body.velocity.y += 4; r.body.angularVelocity.x += rnd(.2, 1); } if (w.k <= 0) { w.m.visible = false; waves.splice(waves.indexOf(w), 1); } }
      W.buoy(dt, SEA, BED);
    };
    Object.assign(A0, { sky: sky(['#6fb7c9', '#bfe0dc', '#ffe6c4']), fog: ['#e6dcc4', 210, 760], hemi: ['#e8f6f4', '#4b7f80', '#fff2d8'], set: { docks: DK, waves, dockAt, onQuay, level, clear, tide, onChannel: () => false, box: { x0: -160, x1: 300, z0: -190, z1: 164 }, view: [-150, 215, -170, 150],
      ground: (x, z) => onQuay(x, z) ? 0 : low(x, z), floor: (x, z, y) => onQuay(x, z) && y > -3 ? 0 : low(x, z), wet: p => !onQuay(p.x, p.z) && level(p.x, p.z) > BED + 2 && p.y < level(p.x, p.z) + 6, swim: (x, z, y) => !onQuay(x, z) && y < level(x, z) && level(x, z) - float() > BED + .1,
      pull: d => { if (d.state !== 'open') return false; d.state = 'closing'; d.t = 0; W.sound('groan', V(d.x, 0, QZ0), 1.2); W.sound('clang', d.at, 1); return true; }, kick: d => { if (d.state === 'fall' || d.state === 'broken' || d.state === 'open') return; d.state = 'fall'; d.v = .28; d.t = 0; } } });
  };

  // the sea: loose things splash, sink or float
  W.buoy = (dt, SEA, BED) => { for (const r of W.bodies) { const b = r.body, p = b.position; if (b.type !== C.Body.DYNAMIC || b.sleepState === 2 || p.y > SEA + 4) continue; const l = W.level(p.x, p.z); if (W.onQuay(p.x, p.z) || p.y > l + 2) { r.in = false; continue; } if (!r.in) { r.in = true; if (l > BED + 2) W.splash(V(p.x, l, p.z), clamp(r.size / 22, .4, 1.8)); } if (l < BED + 2) continue; const k = Math.exp(-dt * (r.float ? 1.6 : 1.1)); b.velocity.scale(k, b.velocity); b.angularVelocity.scale(k, b.angularVelocity); b.velocity.y += dt * (r.float ? G + clamp(l - .8 - p.y, -1, 3) * 7 : G * .45); } };
  W.foam = (p, k) => W.puff({ p, v: V(rnd(-3, 3), rnd(3, 9) * k * .7, rnd(-3, 3)), s: rnd(.6, 1.4) * k, l: rnd(.6, 1.2), c: Math.random() < .5 ? '#eef6f2' : '#a9dbe0', g: G, y1: 1 });
  W.splash = (p, k) => { const n = Math.round(24 * k); for (let i = 0; i < n; i++) { const a = i / n * 6.283, s = rnd(4, 11) * k; W.puff({ p: V(p.x + Math.cos(a) * 5 * k, W.level(p.x, p.z), p.z + Math.sin(a) * 5 * k), v: V(Math.cos(a) * s, rnd(8, 19) * Math.sqrt(k), Math.sin(a) * s), s: rnd(.9, 2) * k, l: rnd(1.1, 1.9), c: Math.random() < .5 ? '#eef6f2' : '#8fd0d8', g: G }); } W.sound('splash', p, .5 + k * .5); };
  /* ---- the wreck ring: eight dead ships round a hole in the reef, at night in a storm. There is no ground, only decks ---- */
  PLAN.wrecks = A0 => {
    const BED = -32, RING = 62, DECK = 5.5, LEN = 42, WID = 19, DEG = [67.5, 22.5, 157.5, 112.5], float = () => Math.min(5, (W.size || 9) * .5);
    const many = (list, c, o, p) => { const n = list.map(g => g.index ? g.toNonIndexed() : g), P = new Float32Array(n.reduce((a, g) => a + g.attributes.position.array.length, 0)); let k = 0; for (const g of n) { P.set(g.attributes.position.array, k); k += g.attributes.position.array.length; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, mat(c, o)); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
    const bx = (x, y, z, w, h, d, ry = 0, rz = 0) => new T.BoxGeometry(w, h, d).rotateZ(rz).rotateY(ry).translate(x, y + h / 2, z), cy = (x, y, z, r0, r1, h, n = 12, rz = 0) => new T.CylinderGeometry(r0, r1, h, n).translate(0, h / 2, 0).rotateZ(rz).translate(x, y, z), rock = (x, y, z, r, k = .7) => { const g = new T.IcosahedronGeometry(r, 0); g.scale(1, k, 1).rotateY(x * 3 + z).translate(x, y, z); return g; };
    const HULL = ['#7d4a3c', '#55666a', '#8a5a40', '#4d5f66'];
    const ships = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { // it lies across the arm that can reach it: x along the ship, z away from the middle
      const a = (i < 4 ? 1 : -1) * DEG[i % 4] * D, f = i % 2 ? 1 : -1, g = new T.Group(); g.position.set(Math.sin(a) * RING, 0, Math.cos(a) * RING); cur.g.add(g);
      const s = new T.Shape([[-LEN / 2, -WID / 2 + 1.5], [-LEN / 2 + 3, -WID / 2], [LEN * .26, -WID / 2], [LEN / 2, -1], [LEN / 2, 1], [LEN * .26, WID / 2], [-LEN / 2 + 3, WID / 2], [-LEN / 2, WID / 2 - 1.5]].map(p => new T.Vector2(p[0] * f, p[1])).slice()[f > 0 ? 'slice' : 'reverse']());
      many([new T.ExtrudeGeometry(s, { depth: 22, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, DECK - 22.3, 0)], HULL[i % 4], 0, g); many([new T.ExtrudeGeometry(s, { depth: .6, bevelEnabled: false }).rotateX(-Math.PI / 2).scale(.93, 1, .9).translate(0, DECK - .58, 0)], '#a98d6d', 0, g);
      many([bx(-16 * f, DECK, 0, 8, 7.5, 13), bx(-16.5 * f, DECK + 7.5, 0, 6, 4, 8)], '#cfc8b6', 0, g); many([bx(-16 * f, DECK + 7.5, 0, 9, .7, 14), bx(-16.5 * f, DECK + 11.5, 0, 7, .7, 9), cy(-17 * f, DECK + 12, 0, .3, .5, 13, 6, .16 * f)], '#a8463c', 0, g);
      many([bx(-11.9 * f, DECK + 3.4, -3, .4, 1.8, 2), bx(-11.9 * f, DECK + 3.4, 3, .4, 1.8, 2), bx(-13.4 * f, DECK + 9, 0, .4, 1.5, 4)], '#ffd68a', { emissive: '#ffb04a', emissiveIntensity: .8 }, g);
      many([cy(10.6 * f, DECK + 3.4, 0, 3.3, 3.3, 8, 12, Math.PI / 2 * f).translate(8 * f - 4 * f, 0, 0), bx(10.6 * f, DECK, 0, 7, 1.2, 7), cy(12 * f, DECK + 6, 0, 1.4, 1.7, 9, 10, -.12 * f)], '#39474c', 0, g);
      many([cy(10.6 * f, DECK + 3.4, 0, 3.45, 3.45, .6, 12, Math.PI / 2 * f).translate(1.2 * f, 0, 0), bx(6.5 * f, DECK + 2.2, 0, .5, 2.6, 3.2)], '#ff7a2a', { emissive: '#ff5a12', emissiveIntensity: 1.2 }, g);
      many([rock(-LEN * .4, -1, WID * .5, 6), rock(LEN * .3, -2, WID * .55, 7), rock(0, -3, -WID * .55, 5)], '#3b4f52', 0, cur.g).applyMatrix4(new T.Matrix4().makeRotationY(a).setPosition(g.position));
      const S = { i, a, f, g, roll: 0, want: 0, sink: 0, down: false, tilt: ((i * 37) % 7 - 3) * .008, parts: [], boiler: V(9 * f, DECK + 3.4, 0), was: '' };
      for (const [x, y, z, w, h, d] of [[-4.5 * f, DECK - 11, 0, 33, 22, WID], [15 * f, DECK - 11, 0, 8, 22, 11], [-16 * f, DECK + 3.75, 0, 8, 7.5, 13], [-16.5 * f, DECK + 9.8, 0, 6, 4.6, 8], [10.8 * f, DECK + 3.4, 0, 8.6, 6.8, 6.8]]) { const b = still(0, 0, 0, w / 2, h / 2, d / 2); S.parts.push({ b, at: V(x, y, z) }); cur.solids.push({ body: b, half: V(w / 2, h / 2, d / 2), ship: S }); } return S;
    });
    const e = new T.Euler(), p = V(), lay = S => { const k = S.roll.toFixed(4) + S.sink.toFixed(4); if (k === S.was) return; S.was = k; S.g.position.y = -13 * ease(S.sink); S.g.quaternion.setFromEuler(e.set(S.roll + S.sink * .1, S.a, S.tilt + S.sink * .13 * S.f, 'YXZ')); S.g.updateMatrixWorld(true); for (const o of S.parts) { p.copy(o.at).applyMatrix4(S.g.matrixWorld); o.b.position.copy(p); o.b.quaternion.copy(S.g.quaternion); o.b.aabbNeedsUpdate = true; } };
    ships.forEach(lay);
    /* the lighthouse rock, out of reach of every arm */
    const LH = V(Math.sin(45 * D) * 97, 0, Math.cos(45 * D) * 97), R0 = 13; many([new T.CylinderGeometry(R0, R0 * 1.25, 26, 9).translate(LH.x, -9, LH.z), rock(LH.x + 13, -1, LH.z + 4, 7), rock(LH.x + 4, -2, LH.z + 15, 9), rock(LH.x - 12, -3, LH.z + 9, 7)], '#4a5f61', 0, cur.g); still(LH.x, -9, LH.z, 10.5, 13, 10.5); cur.solids.push({ body: cur.bodies[cur.bodies.length - 1], half: V(10.5, 13, 10.5) });
    const lx = LH.x + 4, lz = LH.z + 4; many([cy(lx, 4, lz, 3.2, 4.6, 34, 14)], '#e9e4d6', 0, cur.g); many([cy(lx, 14, lz, 4.02, 4.25, 6, 14), cy(lx, 26, lz, 3.55, 3.8, 6, 14), cy(lx, 38, lz, 4.6, 4.6, .8, 14), cy(lx, 43, lz, .4, 3.6, 3, 14)], '#c9504a', 0, cur.g); many([cy(lx, 38.8, lz, 2.4, 2.4, 4.2, 10)], '#fff1b8', { emissive: '#ffe48a', emissiveIntensity: 1.6 }, cur.g); still(lx, 21, lz, 3.4, 17, 3.4); cur.solids.push({ body: cur.bodies[cur.bodies.length - 1], half: V(3.4, 17, 3.4) });
    const beam = new T.Group(); beam.position.set(lx, 41, lz); cur.g.add(beam); for (const s of [1, -1]) { const m = new T.Mesh(new T.CylinderGeometry(13, 1.5, 190, 14, 1, true).translate(0, 95, 0).rotateX(Math.PI / 2 * s), new T.MeshBasicMaterial({ color: '#fff1b8', transparent: true, opacity: .07, depthWrite: false, side: T.DoubleSide, fog: false })); beam.add(m); }
    /* reef and sea */
    { const L = []; for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 112 + (i * 53) % 90; if (Math.hypot(Math.sin(a) * r - LH.x, Math.cos(a) * r - LH.z) > 30) L.push(rock(Math.sin(a) * r, -2, Math.cos(a) * r, 5 + (i * 7) % 9, .9)); } many(L, '#3b4f52', 0, cur.g); }
    W.block(0, BED - 2, 0, 700, 2, 700, '#12343c').castShadow = false; const wm = new T.MeshStandardMaterial({ color: '#1d5560', roughness: .34, metalness: .1, flatShading: true }), sea = new T.Mesh(new T.PlaneGeometry(420, 420, 46, 46).rotateX(-Math.PI / 2), wm); sea.receiveShadow = true; cur.g.add(sea); for (const [x, z, w, d] of [[0, -710, 1840, 1000], [0, 710, 1840, 1000], [-565, 0, 710, 420], [565, 0, 710, 420]]) { const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), wm); m.position.set(x, -.8, z); cur.g.add(m); }
    const P = sea.geometry.attributes.position, base = P.array.slice(), lap = (x, z, t) => Math.sin(x * .07 + t * 1.2) * .8 + Math.sin(z * .09 - t * 1.05 + x * .03) * .7;
    /* rain, and lightning a long way off. No flash when motion is turned down */
    const NR = 420, H = 46, rp = new Float32Array(NR * 12); for (let i = 0; i < NR; i++) { const x = rnd(-46, 46), y = rnd(0, H), z = rnd(-46, 46); for (const [n, o] of [[0, 0], [6, H]]) rp.set([x, y + o, z, x - .35, y + o + 2.4, z], i * 12 + n); } const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.LineSegments(rg, new T.LineBasicMaterial({ color: '#c4dfe0', transparent: true, opacity: .34 })); rain.frustumCulled = false; rain.raycast = () => {}; cur.g.add(rain);
    const bm = new T.MeshBasicMaterial({ color: '#eaf6ff', fog: false, transparent: true }), bolt = new T.Mesh(new T.BufferGeometry(), bm); bolt.visible = false; cur.g.add(bolt); let flash = 0, next = 7;
    const strike = () => { const a = rnd(0, 6.28), r = 330, L = []; let x = Math.sin(a) * r, z = Math.cos(a) * r, y = 190; while (y > 0) { const nx = x + rnd(-16, 16), nz = z + rnd(-16, 16), ny = y - rnd(12, 26), d = V(nx - x, ny - y, nz - z), l = d.length(); L.push(new T.CylinderGeometry(.9, .7, l, 4).applyMatrix4(new T.Matrix4().compose(V((x + nx) / 2, (y + ny) / 2, (z + nz) / 2), new T.Quaternion().setFromUnitVectors(UP, d.divideScalar(l)), V(1, 1, 1)))); x = nx; y = ny; z = nz; } const m = many(L, '#ffffff', 0, cur.g); cur.g.remove(m); bolt.geometry.dispose(); bolt.geometry = m.geometry; bolt.visible = true; flash = 1; W.sound('boom', V(x, 60, z), 1.6); };
    const tide = dt => {
      const t = W.time, L = P.array; for (let i = 0; i < L.length; i += 3) L[i + 1] = lap(base[i], base[i + 2], t); P.needsUpdate = true; beam.rotation.y = t * .32; rain.visible = W.sun.castShadow || !HOST.settings || HOST.settings.quality !== 'low'; rain.position.set(W.cam.position.x, W.cam.position.y - H / 2 - (t * 46) % H, W.cam.position.z);
      next -= dt; if (next < 0) { next = rnd(9, 17); if (!HOST.calm) strike(); else W.sound('boom', V(200, 60, -200), 1.2); } if (flash > 0) { flash = Math.max(0, flash - dt * 1.7); bm.opacity = Math.min(1, flash * 1.6); hemi.intensity = .8 + flash * .45; if (flash <= 0) bolt.visible = false; }
      for (const S of ships) { S.roll += ((S.down ? .12 : S.want) - S.roll) * Math.min(1, dt * 1.4); if (S.down && S.sink < 1) { S.sink = Math.min(1, S.sink + dt / 4.5); if (Math.random() < dt * 34) W.foam(V(S.g.position.x + rnd(-18, 18), 0, S.g.position.z + rnd(-18, 18)), 2.2); } lay(S); }
      for (const S of ships) if (Math.random() < dt * 1.1) { const o = rnd(-20, 20); W.foam(V(o, 0, -WID / 2 - .5).applyAxisAngle(UP, S.a).add(V(Math.sin(S.a) * RING, 0, Math.cos(S.a) * RING)), 1.1); }
      W.buoy(dt, 0, BED);
    };
    const clear = () => { flash = 0; bolt.visible = false; hemi.intensity = .8; for (const S of ships) { Object.assign(S, { roll: 0, want: 0, sink: 0, down: false, was: '' }); lay(S); } };
    const shipAt = (x, z, pad = 2) => ships.find(S => { const dx = x - Math.sin(S.a) * RING, dz = z - Math.cos(S.a) * RING; return Math.abs(dx * Math.cos(S.a) - dz * Math.sin(S.a)) < LEN / 2 + pad && Math.abs(dx * Math.sin(S.a) + dz * Math.cos(S.a)) < WID / 2 + pad; });
    Object.assign(A0, { sky: sky(['#18323f', '#2f5a66', '#7fa39c']), fog: ['#547f83', 150, 620], hemi: ['#b4d8d8', '#234650', '#e6f2ff'], set: { ships, shipAt, RING, DECK, WID, light0: LH, onQuay: () => false, level: () => 0, clear, tide, onChannel: () => false, box: { x0: -130, x1: 130, z0: -130, z1: 130 }, view: [-150, 150, -150, 150],
      ground: () => -float(), wet: q => q.y < 3 && !shipAt(q.x, q.z, -1), swim: (x, z, y) => y < 0 } });
  };
  W.burst = (r, dir) => { // a tank gives way: its legs buckle and it goes over under its own weight
    if (r.dead) return; r.dead = true; W.onBurst?.(r, V(dir.x, 0, dir.z).normalize()); r.fixed = false; r.body.type = C.Body.DYNAMIC; r.body.mass = 700; r.body.updateMassProperties(); r.body.wakeUp(); const d = V(dir.x, 0, dir.z).normalize(), w = .5;
    r.body.angularVelocity.set(d.z * w, 0, -d.x * w); r.body.velocity.set(d.x * w * 18, 0, d.z * w * 18); const p = V(r.body.position.x, 24, r.body.position.z);
    for (let i = 0; i < 90; i++) W.puff({ p: V(p.x + rnd(-9, 9), rnd(16, 34), p.z + rnd(-9, 9)), v: V(d.x * rnd(2, 16) + rnd(-6, 6), rnd(-2, 7), d.z * rnd(2, 16) + rnd(-6, 6)), s: rnd(1, 2.6), l: rnd(1.4, 2.6), c: '#8fdcec', g: G }); W.sound('splash', p, 1); W.sound('crash', p, .8);
  };

  /* ---- particles: one lit set for smoke, dust and water, one glowing set for metal and sparks ---- */
  const N = 420, set = (m, n) => { const o = new T.InstancedMesh(new T.IcosahedronGeometry(1, m.isMeshStandardMaterial ? 1 : 0), m, n); o.frustumCulled = false; scene.add(o); const c = new T.Color(1, 1, 1); for (let i = 0; i < n; i++) o.setColorAt(i, c); return { o, list: Array.from({ length: n }, () => ({ l: 0 })), i: 0, n }; };
  const lit = set(new T.MeshStandardMaterial({ roughness: 1, flatShading: true}), N), hot = set(new T.MeshBasicMaterial(), N), dm = new T.Object3D(), col = new T.Color();
  W.puff = q => { const s = q.hot ? hot : lit, i = s.i++ % s.n; s.list[i] = { v: V(), g: 0, drag: 0, grow: 0, r: Math.random() * 6, m: q.l, y0: -99, ...q }; s.o.setColorAt(i, col.set(q.c)); s.o.instanceColor.needsUpdate = true; };
  W.dust = (p, k = 1) => { const n = Math.round(26 * Math.min(1.4, k)); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .3, s = rnd(7, 19) * k; W.puff({ p: V(p.x + Math.cos(a) * 7 * k, p.y + 1, p.z + Math.sin(a) * 7 * k), v: V(Math.cos(a) * s, rnd(1, 5) * k, Math.sin(a) * s), s: rnd(1.4, 3.2) * k, l: rnd(1.2, 2.6), c: Math.random() < .5 ? '#7f8f8a' : '#6d7f7c', drag: 1.7, grow: 1.2 }); } };
  W.sparks = (p, n, k = 1, up = 0) => { for (let i = 0; i < n; i++) W.puff({ p: p.clone(), v: V(rnd(-1, 1), rnd(-.2, 1.2) + up, rnd(-1, 1)).multiplyScalar(rnd(6, 20) * k), s: rnd(.18, .5) * k, l: rnd(.4, 1.1), c: Math.random() < .5 ? '#ffd27a' : '#ff8a30', g: G, hot: true }); };
  W.steam = (p, n, k = 1) => { for (let i = 0; i < n; i++) W.puff({ p: V(p.x + rnd(-3, 3), p.y + rnd(-3, 3), p.z + rnd(-3, 3)), v: V(rnd(-5, 5), rnd(4, 13), rnd(-5, 5)), s: rnd(.9, 2.1) * k, l: rnd(1.2, 2.4), c: Math.random() < .5 ? '#948d89' : '#857d7b', drag: .8, grow: 1.4 }); };
  const tick = (s, dt) => {
    s.list.forEach((q, i) => {
      if (q.l > 0) {
        q.l -= dt; q.v.y -= q.g * dt; if (q.drag) q.v.multiplyScalar(Math.exp(-q.drag * dt)); q.p.addScaledVector(q.v, dt); const y0 = q.p.y < .3 ? W.ground(q.p.x, q.p.z) : -99; if (q.p.y < y0) { q.p.y = y0; q.v.y *= -.3; q.v.x *= .6; q.v.z *= .6; if (q.land) { q.land(q.p); q.l = 0; } }
        const a = 1 - q.l / q.m, z = q.s * (1 + q.grow * a) * (q.l / q.m < .35 ? q.l / q.m / .35 : 1) * (q.hot ? 1 : clamp((q.p.distanceTo(W.cam.position) - 5) / 16, 0, 1)); dm.position.copy(q.p); dm.rotation.set(q.r, q.r * 2, 0); dm.scale.setScalar(Math.max(.001, z)); dm.updateMatrix(); s.o.setMatrixAt(i, dm.matrix); q.done = false;
      } else if (!q.done) { q.done = true; dm.scale.setScalar(0); dm.updateMatrix(); s.o.setMatrixAt(i, dm.matrix); }
    }); s.o.instanceMatrix.needsUpdate = true;
  };

  /* ---- molten pools: they spread, then crust over ---- */
  W.pool = (x, z) => { const m = new T.Mesh(new T.CircleGeometry(1, 26).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ff7a1c' })); m.position.set(x, W.ground(x, z) + .12 + W.pools.length % 5 * .02, z); scene.add(m); const p = { mesh: m, r: 0, want: 0, t: 0, x, z }; W.pools.push(p); return p; };
  const A = new T.Color('#ff8a24'), B = new T.Color('#26363a');
  const pools = dt => { for (const p of [...W.pools]) { p.t += dt; p.r += (p.want - p.r) * Math.min(1, dt * 1.6); p.mesh.scale.setScalar(Math.max(.01, p.r)); p.hot = p.t < 11; p.mesh.material.color.copy(A).lerp(B, ease((p.t - 6) / 6)); if (p.t > 24) { p.mesh.position.y -= dt * .1; if (p.t > 26) { W.toss(p.mesh); W.pools.splice(W.pools.indexOf(p), 1); } } } };

  /* ---- a heavy thing meets the ground ---- */
  W.thud = (p, k, small) => { if (W.rec && !W.rec.done && k > .3) W.rec.ev.push({ t: W.rec.t, p: p.clone(), k, s: small }); if (W.wet && W.wet(p)) W.splash(p, small ? k * .8 : k * 1.2); else if (p.y < W.ground(p.x, p.z) + 5) W.dust(p, small ? k * .7 : k); else W.steam(p, 3, .7); W.sound('boom', p, k); W.quake(p, k * (small ? .5 : 1)); };
  W.quake = (p, k) => { const d = W.ear ? W.ear.distanceTo(p) : 0; W.shake = Math.max(W.shake, k * 1.5 / (1 + d / 60)); };

  /* ---- sound: filtered noise only. It arrives late from far away, 340 m a second ---- */
  let ac, out, noise, air; W.mute = false;
  W.audio = () => { const h = HOST.audio(); if (!h || !h.ctx || ac) return; ac = h.ctx; out = ac.createGain(); out.gain.value = 1; out.connect(h.out); noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = (b + .03 * w) / 1.03; d[i] = w * .35 + b * 2.4; } const s = W.hum = ac.createBufferSource(), f = ac.createBiquadFilter(); air = ac.createGain(); s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = 260; f.Q.value = .5; air.gain.value = .02; s.connect(f); f.connect(air); air.connect(out); s.start(); };
  W.hush = () => { try { W.hum?.stop(); out?.disconnect(); } catch (e) {} ac = null; };
  W.wind = v => { if (air && ac) air.gain.setTargetAtTime(clamp(v, .01, .3), ac.currentTime, .2); };
  const KIND = { boom: [150, 32, 1.5, 1.5, 'lowpass'], crash: [1900, 180, 1.2, .55, 'lowpass'], groan: [210, 90, 2.2, 1.5, 'bandpass', 7], shot: [2600, 420, .12, .2, 'lowpass'], clang: [1500, 700, .4, .8, 'bandpass', 12], steam: [5200, 1700, 1.8, .22, 'highpass'], splash: [2400, 400, 2, .5, 'lowpass'], jet: [900, 260, .4, .35, 'lowpass'], pour: [700, 380, 1.1, .5, 'lowpass'], step: [420, 90, .14, .35, 'lowpass'], roar: [120, 46, 2.6, 2.2, 'bandpass', 3] };
  const last = {};
  W.sound = (kind, p, k = 1) => { if (!ac || W.silent) return; if (last[kind] > W.time - .06) return; last[kind] = W.time; const [f0, f1, len, vol, type, q] = KIND[kind], d = p && W.ear ? W.ear.distanceTo(p) : 0, t = ac.currentTime + d / 340, L = len * (.7 + k * .4), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; f.type = type; if (q) f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + L); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(Math.min(2, vol * k / (1 + d / 90)), t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + L); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 1.2); s.stop(t + L + .05); };

  /* ---- the replay: every loose body is written down as it falls, then played back slowly ---- */
  W.rec = null; W.record = () => { W.rec = { t: 0, frames: [], ev: [] }; };
  W.play = t => { const R = W.rec, f = R.frames, n = Math.min(f.length - 1.001, t * 60), i = Math.floor(n), k = n - i, a = f[i], b = f[i + 1]; for (let q = 0; q < a.length; q++) { const x = a[q], y = b[q]; if (!y || x.m !== y.m) continue; x.m.position.lerpVectors(x.p, y.p, k); x.m.quaternion.copy(x.q).slerp(y.q, k); } while (R.ev.length && R.ev[0].t <= t) { const e = R.ev.shift(); W.thud(e.p, e.k, e.s); } };
  W.fx = dt => { W.time += dt; tick(lit, dt); tick(hot, dt); W.shake = Math.max(0, W.shake - dt * 1.7); };
  W.step = dt => {
    W.time += dt; W.tide?.(dt); phys.step(1 / 60, dt, 3); for (const f of W.later.splice(0)) f();
    for (const r of [...W.bodies]) { const b = r.body, v = b.velocity.length(); if (v > 60) b.velocity.scale(60 / v, b.velocity); r.mesh.position.copy(b.position); r.mesh.quaternion.copy(b.quaternion); if (b.position.y < -60) W.drop(r); }
    if (W.rec && !W.rec.done) { const R = W.rec; R.t += dt; while (R.frames.length < R.t * 60 && R.frames.length < 420) R.frames.push(W.bodies.map(b => ({ m: b.mesh, p: b.mesh.position.clone(), q: b.mesh.quaternion.clone() }))); if (R.frames.length >= 420) R.done = true; }
    tick(lit, dt); tick(hot, dt); pools(dt); W.shake = Math.max(0, W.shake - dt * 1.7);
  };
  W.load('yard');
  // pushes a ball out of a turned box. Returns the way out, or null
  const _a = V(), _q = new T.Quaternion(), _n = V();
  W.ballBox = (c, r, pos, quat, half) => { _q.set(quat.x, quat.y, quat.z, quat.w).invert(); _a.copy(c).sub(pos).applyQuaternion(_q); const k = V(clamp(_a.x, -half.x, half.x), clamp(_a.y, -half.y, half.y), clamp(_a.z, -half.z, half.z)); _n.copy(_a).sub(k); let d = _n.length(); if (d >= r) return null; if (d < 1e-4) { const e = [half.x - Math.abs(_a.x), half.y - Math.abs(_a.y), half.z - Math.abs(_a.z)], i = e.indexOf(Math.min(...e)); _n.set(0, 0, 0).setComponent(i, Math.sign(_a.getComponent(i)) || 1); d = -e[i]; } else _n.divideScalar(d); return { n: _n.clone().applyQuaternion(_q.invert()), d: r - d }; };
  return W;
})();

/* Giant Hunts: what every giant shares. Springs, limbs that reach, being hit, and coming apart as rigid bodies. */
const Rig = (() => {
  const W = World, m0 = new T.Matrix4(), v0 = V(), q0 = new T.Quaternion();
  const spring = (o, want, w, z, dt) => { const n = Math.ceil(dt * 120); for (let i = 0; i < n; i++) { const h = dt / n; o.v += (w * w * (want - o.x) - 2 * z * w * o.v) * h; o.x += o.v * h; } return o.x; };
  const S = (x = 0) => ({ x, v: 0 });
  // two-bone reach: turns the upper and lower part so the end lands on the target. pole is the side the joint bends to
  const X = V(), Y = V(), Z = V();
  function basis(down, front, out) { Y.copy(down).negate().normalize(); Z.copy(front).addScaledVector(Y, -front.dot(Y)).normalize(); X.crossVectors(Y, Z); return out.setFromRotationMatrix(m0.makeBasis(X, Y, Z)); }
  function reach(up, lo, a, b, target, pole, face, k) {
    up.g.parent.updateWorldMatrix(true, false); const s = up.g.position.clone().applyMatrix4(up.g.parent.matrixWorld), dir = target.clone().sub(s), d = clamp(dir.length(), Math.abs(a - b) + 1, a + b - .05); dir.normalize();
    const c = (a * a + d * d - b * b) / (2 * a * d), side = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize(), el = s.clone().addScaledVector(dir, c * a).addScaledVector(side, Math.sqrt(Math.max(0, 1 - c * c)) * a), end = s.clone().addScaledVector(dir, d);
    const pq = up.g.parent.getWorldQuaternion(new T.Quaternion()), uw = basis(el.clone().sub(s), face, new T.Quaternion()), lw = basis(end.clone().sub(el), face, new T.Quaternion());
    up.g.quaternion.slerp(pq.clone().invert().multiply(uw), k); lo.g.quaternion.slerp(uw.clone().invert().multiply(lw), k); return lw;
  }
  const fwd = a => V(Math.sin(a), 0, Math.cos(a));
  function give(A) {
    let liveAt = -1, liveSet = [], kin = []; A.look = { x: 0, y: 0 }; A.hook = () => 0; // the game fills the hook in
    A.stale = () => { liveAt = -1; }; A.world = o => o.at.clone().applyMatrix4(o.j.g.matrixWorld); A.alive = j => { for (; j; j = j.parent) if (j.off) return false; return true; };
    A.live = () => { if (liveAt !== W.time) { liveAt = W.time; liveSet = A.meshes.filter(o => A.alive(o.part.j)); } return liveSet; };
    A.hitPoint = ray => { const h = ray.intersectObjects(A.live(), false)[0]; return h && h.point; };
    A.kin = () => kin; A.noKin = () => { for (const k of kin) W.phys.removeBody(k.b); kin = []; };
    A.build = (id, names) => {
      if (A.rig) W.toss(A.rig.root); A.noKin(); const m = A.rig = Mechs.buildMech(id); W.scene.add(m.root); m.root.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); for (const j of m.joints) { j.hp = Infinity; for (const p of j.plates) p.max = p.hp = 14; }
      A.meshes = []; A.extra = []; m.root.traverse(o => { if (o.isMesh) (o.part && (o.part.j || id === 'crucible') ? A.meshes : A.extra).push(o); });
      for (const j of m.joints) { const b = new T.Box3(); j.g.children.forEach(c => { if (c.isMesh && c.part) { c.geometry.computeBoundingBox(); b.union(c.geometry.boundingBox); } }); j.box = b.isEmpty() ? null : { c: b.getCenter(V()), h: b.getSize(V()).multiplyScalar(.5) }; }
      for (const n of names) { const j = m.named[n], h = j.box.h.clone().multiplyScalar(n === 'torso' ? .82 : .92), b = new C.Body({ mass: 0, type: C.Body.KINEMATIC, shape: new C.Box(new C.Vec3(h.x, h.y, h.z)), collisionFilterGroup: 4, collisionFilterMask: 2 }); W.phys.addBody(b); kin.push({ j, b, h, p: V(), q: new T.Quaternion(), first: true }); } return m;
    };
    A.away = () => { if (A.rig) W.toss(A.rig.root); A.rig = null; A.noKin(); A.mode = 'off'; };
    A.moveKin = dt => { for (const o of kin) { if (!A.alive(o.j)) { o.b.position.y = -500; o.first = true; continue; } v0.copy(o.j.box.c).applyMatrix4(o.j.g.matrixWorld); o.j.g.getWorldQuaternion(q0); const b = o.b; if (o.first || A.mode === 'frozen') { b.velocity.set(0, 0, 0); b.angularVelocity.set(0, 0, 0); b.position.copy(v0); b.quaternion.copy(q0); o.first = false; } else { b.position.copy(o.p); b.quaternion.copy(q0); b.velocity.set((v0.x - o.p.x) / dt, (v0.y - o.p.y) / dt, (v0.z - o.p.z) / dt); } o.p.copy(v0); o.q.copy(q0); } };
    // a part comes off as one rigid body. A tall part goes over like a felled tree, turning about its foot
    A.loosen = (j, { dir, tip = 0, speed = 0, mass = 100, round, shrink = .94, mask = 3, spin = 0 }) => {
      if (!A.alive(j)) return null; A.rig.root.updateMatrixWorld(true); const wq = j.g.getWorldQuaternion(new T.Quaternion()), inv = m0.clone().copy(j.g.matrixWorld).invert(), b = new T.Box3(), v = V(), rel = new T.Matrix4();
      j.g.traverse(o => { if (!o.isMesh || !o.part || !A.alive(o.part.j)) return; o.geometry.computeBoundingBox(); const g = o.geometry.boundingBox; rel.multiplyMatrices(inv, o.matrixWorld); for (let i = 0; i < 8; i++) b.expandByPoint(v.set(i & 1 ? g.min.x : g.max.x, i & 2 ? g.min.y : g.max.y, i & 4 ? g.min.z : g.max.z).applyMatrix4(rel)); });
      if (b.isEmpty()) { j.off = true; j.g.visible = false; return null; } const c = b.getCenter(V()), h = b.getSize(V()).multiplyScalar(.5 * shrink), o = new T.Group(); o.position.copy(c).applyMatrix4(j.g.matrixWorld); o.quaternion.copy(wq); o.updateMatrixWorld();
      const copy = j.g.clone(true); const drop = []; let nth = 0; const from = []; j.g.traverse(x => from.push(x)); copy.traverse(x => { const src = from[nth++]; if (src.isMesh && (!src.part || !A.alive(src.part.j))) drop.push(x); }); for (const x of drop) x.parent?.remove(x);
      new T.Matrix4().multiplyMatrices(o.matrixWorld.clone().invert(), j.g.matrixWorld).decompose(copy.position, copy.quaternion, copy.scale); copy.visible = true; o.add(copy); W.scene.add(o);
      const r = Math.max(h.x, h.z), shape = round ? new C.Cylinder(r * .95, r * .95, h.y * 2, 10) : new C.Box(new C.Vec3(Math.max(.4, h.x), Math.max(.4, h.y), Math.max(.4, h.z))), body = W.loose(o, shape, mass, { mask, half: h, part: j.name });
      if (tip) { const ax = V(dir.z, 0, -dir.x), foot = V(0, -Math.sign(wq.x * 0 + V(0, 1, 0).applyQuaternion(wq).y || 1) * h.y, 0).applyQuaternion(wq).negate(), vel = ax.clone().multiplyScalar(tip).cross(foot); body.body.angularVelocity.set(ax.x * tip, 0, ax.z * tip); body.body.velocity.set(vel.x + dir.x * 5, vel.y + 2, vel.z + dir.z * 5); }
      else body.body.velocity.set(dir.x * speed, Math.abs(speed) * .35, dir.z * speed); if (spin) body.body.angularVelocity.set(rnd(-spin, spin), rnd(-spin, spin), rnd(-spin, spin));
      j.off = true; j.g.visible = false; A.stale(); body.arm = W.time + 1.6; W.steam(o.position, 8); W.sparks(o.position, 20, 1.4); return body;
    };
    A.collapse = () => { // every part lets go of its neighbour and the whole building comes down
      A.crumble = 1; A.shake = 0; for (const o of A.extra) o.visible = false; A.noKin(); const c = A.pos(), js = A.rig.joints.filter(j => j.box && A.alive(j)), order = js.reverse(); // children first, so each part is its own body
      for (const j of order) { const p = j.box.c.clone().applyMatrix4(j.g.matrixWorld), out = V(p.x - c.x, 0, p.z - c.z), h = j.box.h; if (out.lengthSq() > 1) out.normalize(); const b = A.loosen(j, { dir: out, speed: rnd(2, 9), mass: clamp(h.x * h.y * h.z * .5, 20, 2500), shrink: .62, mask: 3, spin: .35 }); if (b) { b.arm = 0; if (j.name === 'torso') { b.body.velocity.set(rnd(-2, 2), 17, 5); b.body.angularVelocity.set(.75, .1, .25); } } }
      W.thud(c, 1.8); W.sound('crash', c, 1.6); for (let i = 0; i < 6; i++) (W.wet && W.wet(c) ? W.splash : W.dust)(c.clone().add(V(rnd(-30, 30), 0, rnd(-40, 20))), 1.5); W.sparks(c.clone().setY(30), 90, 2.4, .6); A.mode = 'off'; A.dead = true;
    };
  }
  return { spring, S, basis, reach, fwd, give };
})();
/* Giant Hunts: Crucible, 110 m. Feet stay where they are planted and the legs are solved to reach them.
   The body is a mass on springs above the feet, so it sways into each step and lags behind its own moves. */
const Crucible = (() => {
  const W = World, A = { id: 'crucible', name: 'Crucible', arena: 'yard', solidFor: /foot|shin|wall/, tieable: /idle|walk|totank|drink|stomp|claw|pour|reload/, about: '110 m walking foundry', reach: 37, PARTS: [['chimneys', 'Chimneys'], ['boom', 'Crane'], ['doors', 'Furnace doors']], WAY: { pour: 'It froze bent low. Climb the ladle arm', claw: 'It froze with its claw down. Run up that arm', stuck: 'It froze with one foot in the pit. Climb the bent leg', slump: 'It froze slumped over. Climb an arm', down: 'It is down. Climb on to its back' }, top: 0, fold: 0, mode: 'off', heat: 0, anger: 0, parts: {}, freeze: 0 };
  const L1 = 23, L2 = 23.5, SOLE = 7.9, U1 = 20, U2 = 17.5, TALL = 54, FREEZE = A.FREEZE = 45;
  const q0 = new T.Quaternion(), q1 = new T.Quaternion(), e0 = new T.Euler(), m0 = new T.Matrix4(), v0 = V(), v1 = V(), v2 = V();
  const { spring, S, reach, fwd } = Rig; Rig.give(A);
  let m, J, idle = 0, hitDone = false;
  const wreck = A.wreck = new Mechs.Debris(W.scene, 26);


  A.spawn = () => {
    m = A.build('crucible', ['footL', 'footR', 'shinL', 'shinR', 'thighL', 'thighR', 'pelvis', 'torso', 'armL', 'armR', 'foreL', 'foreR', 'wallLF', 'wallRF']); J = m.named;
    Object.assign(A, { mode: 'idle', t: 2.5, heat: 12, anger: 0, freeze: 0, pose: '', x: S(0), z: S(-18), y: S(TALL), yaw: S(0), lean: S(0), roll: S(0), twist: S(0), swing: S(0), wR: 0, wL: 0, fold: 0, legs: 1, open: S(0), boom: 0, cd: 0, last: '', side: 'L', parked: 0, shake: 0, shakeT: 4, clock: 0, dead: false, stream: 0, pending: false, bombs: 2, crumble: 0, warned: false });
    A.handR = V(-30, 40, 20); A.handL = V(30, 40, 20); A.off = V(); A.crouch = TALL; A.leanTo = 0; A.twistTo = 0; A.vx = A.vz = 0;
    A.top = 0; A.topV = 0;
    A.foot = { L: { p: V(13, SOLE, -18), yaw: 0, t: 1, s: 1 }, R: { p: V(-13, SOLE, -18), yaw: 0, t: 1, s: -1 } };
    A.parts = { chimneys: 0, boom: 0, doors: 0 };
    A.targets = [0, 1, 2, 3].map(i => ({ id: 'stack' + i, part: 'chimneys', j: J['stack' + i], at: V(0, 39, 0), hp: 1 })).concat([{ id: 'boom', part: 'boom', j: J.boom, at: V(0, 0, 0), hp: 3 }], [1, -1].map(s => ({ id: 'door' + s, part: 'doors', j: J['door' + s], at: V(s * 4, 0, 1), hp: 2 })));
    A.steamAt = [['torso', .1, 0, 1, -13], ['torso', -.5, .1, -1, 4], ['torso', .6, 0, -1, -10], ['thighL', 1, 0, .4], ['thighR', -1, 0, .4], ['foreL', .4, 0, 1], ['armR', -1, .3, 0], ['armL', 1, .3, 0]];
    A.vents = [{ j: J.torso, at: V(0, 20, 13), id: 'furnace' }, { j: J.foreR, at: V(0, -10, 7), id: 'arm' }, { j: J.ladle, at: V(0, -5, 0), id: 'ladle' }, { j: J.shinL, at: V(0, -13, -10), id: 'legL' }, { j: J.shinR, at: V(0, -13, -10), id: 'legR' }];
    place(.001); for (const k of A.kin()) k.first = true;
  };
  const local = (x, z) => V(A.x.x + Math.cos(A.yaw.x) * x + Math.sin(A.yaw.x) * z, 0, A.z.x - Math.sin(A.yaw.x) * x + Math.cos(A.yaw.x) * z);
  A.pos = () => V(A.x.x, 0, A.z.x);
  const slow = () => 1 - A.anger * .1; // it gets quicker with every part it loses

  /* ---- feet ---- */
  function lift(f, to, yaw, dur, high) { f.from = f.p.clone(); f.to = V(clamp(to.x, -98, 98), 0, clamp(to.z, -78, 72)); const pit = W.inPit(f.to.x, f.to.z, 3); f.deep = high > 14 && pit; if (pit && !f.deep) f.to.z = pit[1] - W.deep - 27; f.to.y = SOLE + (f.deep ? -W.deep : 0); f.y0 = f.yaw; f.y1 = yaw; f.t = 0; f.dur = dur; f.high = high; }
  const down = () => A.foot.L.t >= 1 && A.foot.R.t >= 1;
  function walkFeet(dt) {
    for (const f of [A.foot.L, A.foot.R]) {
      if (f.t >= 1) continue; f.t += dt / f.dur; const k = Math.min(1, f.t);
      if (f.hold && k > .55) { f.t = Math.min(f.t, .6); } // a stomp hangs in the air first
      const u = Math.min(1, f.t), e = f.hold !== undefined ? ease(u / .6) : ease(u); f.p.x = mix(f.from.x, f.to.x, e); f.p.z = mix(f.from.z, f.to.z, e); f.yaw = f.y0 + wrap(f.y1 - f.y0) * e;
      const up = f.hold !== undefined ? (u < .6 ? ease(u / .5) : 1 - Math.pow((u - .6) / .4, 2)) : Math.sin(Math.PI * Math.pow(u, .85)); f.p.y = (u < 1 ? mix(f.from.y, f.to.y, e) : f.to.y) + up * f.high;
      if (f.t >= 1) land(f);
    }
  }
  function land(f) {
    f.p.copy(f.to); const st = f.hold !== undefined, p = V(f.p.x, f.p.y - SOLE, f.p.z + 3); delete f.hold; A.y.v -= st ? 9 : 3.2; W.thud(p, st ? 1.5 : .75); W.push(p, st ? 60 : 30, st ? 11 : 3.5, 1); A.hook('step', p, st, f);
    for (const r of W.bodies) if (r.tank && !r.dead && Math.hypot(r.body.position.x - p.x, r.body.position.z - p.z) < 24) W.burst(r, V(r.body.position.x - p.x, 0, r.body.position.z - p.z));
  }
  function stride(goal, face) { // one step towards goal. Heel to toe, never sliding
    const c = A.pos(), to = goal.clone().sub(c); to.y = 0; const d = to.length(), go = Math.min(d, 21); if (d > .1) to.multiplyScalar(go / d); const turn = clamp(wrap(face - A.yaw.x), -.6, .6), y = A.yaw.x + turn, n = c.add(to), f = A.foot[A.side], r = V(Math.cos(y), 0, -Math.sin(y)).multiplyScalar(f.s * 13); A.side = A.side === 'L' ? 'R' : 'L'; lift(f, n.add(r).addScaledVector(to, .4), y, 1.75 * slow(), 9);
  }

  /* ---- what it decides to do ---- */
  const set = (mode, t) => { A.mode = mode; A.t = t; A.clock = 0; hitDone = false; };
  const boil = n => { if (!A.freeze && A.mode !== 'off') A.heat = Math.min(100, A.heat + n); };
  function choose(P) {
    const c = A.pos(), d = Math.hypot(P.x - c.x, P.z - c.z), ang = Math.abs(wrap(Math.atan2(P.x - c.x, P.z - c.z) - A.yaw.x)), tank = W.tanks.filter(t => !t.dead).sort((a, b) => a.home.distanceTo(c) - b.home.distanceTo(c))[0];
    if (A.hook('riding')) return set('idle', 1);
    if (A.heat > 66 && tank && A.cd <= 0) { A.tank = tank; return set('totank', 14); }
    if (ang > .8) return set('walk', 1);
    const opts = []; if (d < 40) opts.push('stomp', 'stomp'); if (d > 20 && d < 60) opts.push('claw'); if (d > 24 && d < 90) opts.push('pour'); if (A.heat < 45 && !A.parts.boom && d > 30) opts.push('reload'); const o = opts.filter(x => x !== A.last);
    if (!o.length || (d > 70 && Math.random() < .6)) return set('walk', 1); const k = o[Math.random() * o.length | 0]; A.last = k; start(k, P);
  }
  function start(k, P) {
    A.aim = P.clone(); A.aim.y = 0; if (k !== 'stomp') A.hook('warn', k);
    if (k === 'stomp') { const c = A.pos(), l = (P.x - c.x) * Math.cos(A.yaw.x) - (P.z - c.z) * Math.sin(A.yaw.x), f = A.foot[l > 0 ? 'L' : 'R']; A.side = l > 0 ? 'R' : 'L'; lift(f, P, A.yaw.x, 3.3 * slow(), 25); f.hold = true; A.stomper = f; A.hook('warn', k); }
    W.sound('groan', V(A.x.x, 70, A.z.x), 1); set(k, { stomp: 6, claw: 5.4, pour: 7.4, reload: 6.2 }[k]);
  }
  A.start = start;

  function think(dt, P) {
    A.clock += dt; A.t -= dt; const c = A.pos(), dx = P.x - c.x, dz = P.z - c.z, d = Math.hypot(dx, dz), to = Math.atan2(dx, dz), s = slow(), k = A.clock / s;
    A.crouch = TALL; A.leanTo = .04; A.twistTo = 0; A.off.set(0, 0, 0); let wr = 0, wl = 0, rate = 3; const face = clamp(wrap(to - A.yaw.x), -.5, .5);
    if (A.mode === 'idle') { A.twistTo = face * .6; if (A.t <= 0 && down()) choose(P); }
    else if (A.mode === 'walk') { A.leanTo = .1; if (down()) { if (A.steps === undefined || A.steps === null) A.steps = 2 + (Math.random() * 2 | 0); if (A.steps-- > 0) { const goal = d > 48 ? c.clone().add(V(dx, 0, dz).multiplyScalar((d - 44) / d)) : c.clone(); stride(goal, to); boil(.8); } else { delete A.steps; set('idle', .5 * s); } } }
    else if (A.mode === 'totank') { // walk over and drink, which cools it. You can knock the tank down first
      const h = A.tank.home, far = Math.hypot(h.x - c.x, h.z - c.z), a = Math.atan2(h.x - c.x, h.z - c.z); A.leanTo = .1; if (A.tank.dead) { A.hook('dry'); A.cd = 6; set('idle', .6); }
      else if (down()) { if (far > 37 || Math.abs(wrap(a - A.yaw.x)) > .2) { if (A.t < 0) { A.cd = 12; set('idle', .5); } else stride(far > 37 ? c.clone().add(V(h.x - c.x, 0, h.z - c.z).multiplyScalar((far - 34) / far)) : c.clone(), a); } else set('drink', 5); }
    }
    else if (A.mode === 'drink') { const h = A.tank.home, p = V(h.x, 34, h.z); A.crouch = 42; A.leanTo = .3; wl = 1; rate = 1.6; A.handL.lerp(p.lerp(V(c.x, 34, c.z), .28).setY(47), Math.min(1, dt * 3)); if (A.tank.dead) { A.hook('dry'); A.cd = 8; set('idle', 1); } else if (k > 1.5) { A.heat = Math.max(20, A.heat - 11 * dt); if (Math.random() < dt * 14) W.steam(A.handL.clone().add(V(0, -14, 0)), 2, 1.3); if (Math.random() < dt * 2) W.sound('steam', A.handL, .8); } if (A.t <= 0) { A.cd = 14; set('idle', .5); } }
    else if (A.mode === 'stomp') { const f = A.stomper; A.leanTo = .06; if (f.t < .5 && f.hold) { const r = P.clone(); r.y = 0; const far = r.sub(c); if (far.length() > 40) far.setLength(40); far.add(c); f.to.x += clamp(far.x - f.to.x, -14 * dt, 14 * dt); f.to.z += clamp(far.z - f.to.z, -14 * dt, 14 * dt); const pit = W.inPit(f.to.x, f.to.z, 0); f.deep = !!pit; if (pit) { f.to.x = pit[0]; f.to.z += (clamp(f.to.z, pit[1] - 6, pit[1] + 6) - f.to.z) * Math.min(1, dt * 6); } f.to.y = SOLE - (pit ? W.deep : 0); }
      if (f.hold && f.t >= .59) { f.wait = (f.wait || 0) + dt; if (f.wait > .55 * s) { f.t = .6001; f.dur = 1.05; f.hold = false; delete f.wait; } }
      if (f.t >= 1) { if (f.deep) { A.crouch = 40; A.leanTo = .5; if (A.mode === 'stomp') { A.hook('stuck'); boil(12); set('stuck', 6.5); } } else if (!hitDone) { hitDone = true; boil(7); A.t = 1.1; } else if (A.t <= 0) set('idle', .9 * s); } }
    else if (A.mode === 'stuck') { A.crouch = 38; A.leanTo = .55; A.off.set(Math.sin(A.clock * 5) * .5, 0, 0); if (A.t <= 0) { const f = A.stomper; lift(f, c.clone().add(V(Math.cos(A.yaw.x) * f.s * 13, 0, -Math.sin(A.yaw.x) * f.s * 13)), A.yaw.x, 1.9, 13); if (f.deep) f.deep = false; set('idle', 2.4); } }
    else if (A.mode === 'claw') { // up, over you, and down hard. The claw digs in and it has to pull it out
      A.twistTo = -face * -.8; const p = A.aim; if (k < 1.5) { p.x += clamp(P.x - p.x, -13 * dt, 13 * dt); p.z += clamp(P.z - p.z, -13 * dt, 13 * dt); }
      const v = p.clone().sub(c), l = v.length(); v.setLength(clamp(l, 26, 45)); p.copy(c).add(v); wl = 1;
      if (k < 1.7) { rate = 2.4; A.leanTo = -.12; A.handL.lerp(local(27, 16).setY(104), Math.min(1, dt * 3)); }
      else { A.crouch = 25; A.leanTo = .85; rate = 9; const s0 = c.clone().addScaledVector(v, .78); s0.y = 15; A.handL.lerp(s0, Math.min(1, dt * (k < 2.3 ? 7 : 12))); if (!hitDone && k > 2.2) { hitDone = true; const q = p.clone(); W.thud(q, 1.35); W.push(q, 45, 9, 1); boil(8); A.hook('claw', q); W.sound('clang', q, 1); A.y.v -= 4; } }
      if (A.t < .9 * s) { wl = 0; rate = 2; A.crouch = 45; A.leanTo = .2; } if (A.t <= 0) set('idle', .8 * s); }
    else if (A.mode === 'pour') { // drops low, swings the ladle out and tips it. The metal flies as a real stream
      A.crouch = 31; A.leanTo = .55; A.twistTo = face * .8; wr = 1; rate = 2.2; if (k < 1.9) { A.aim.x += clamp(P.x - A.aim.x, -16 * dt, 16 * dt); A.aim.z += clamp(P.z - A.aim.z, -16 * dt, 16 * dt); }
      const f = fwd(Math.atan2(A.aim.x - c.x, A.aim.z - c.z)); A.handR.lerp(c.clone().add(local(-16, 0).sub(c)).addScaledVector(f, 30).setY(23), Math.min(1, dt * 3.2)); A.tip = ease((k - 1.7) / .6) * (A.t > 1.4 * s ? 1 : ease(A.t / 1.4));
      if (k > 2.2 && A.t > 1.5 * s) { if (!hitDone) { hitDone = true; boil(9); A.poolNow = W.pool(A.aim.x, A.aim.z); A.hook('pour'); } A.poolNow.want = Math.min(15 + A.anger, A.poolNow.want + dt * 7); pourFrom(A.aim, dt); }
      if (A.t < 1 * s) { wr = 0; A.crouch = 46; A.leanTo = .2; } if (A.t <= 0) { A.tip = 0; set('idle', .8 * s); } }
    else if (A.mode === 'reload') { // the furnace opens to be fed
      A.leanTo = -.1; A.twistTo = face * .5; A.boom = ease(k / 1.6) * (A.t > 1.4 ? 1 : ease(A.t / 1.4)); if (Math.random() < dt * 18) W.sparks(J.torso.g.localToWorld(V(rnd(-5, 5), 20 + rnd(-5, 5), 15)), 2, 1.2); if (A.t <= 0) { A.boom = 0; A.heat = Math.max(0, A.heat - 10); set('idle', .5); } }
    else if (A.mode === 'slump') { A.crouch = 25; A.leanTo = .82; wr = wl = 1; rate = 2.5; A.handL.lerp(local(27, 33).setY(14), Math.min(1, dt * 3)); A.handR.lerp(local(-27, 33).setY(22), Math.min(1, dt * 3)); }
    A.openTo = A.mode === 'reload' ? 1 : 0;
    if (A.hook('riding') && !['stomp', 'claw', 'pour'].includes(A.mode)) { // something is on it: it plants its feet and shakes
      A.shakeT -= dt; if (A.shakeT < 0) { if (A.shakeT < -2.4) { A.shakeT = rnd(3, 4.6) * s; } else if (!A.warned) { A.warned = true; W.sound('roar', V(A.x.x, 80, A.z.x), 1); A.hook('shake'); } } else A.warned = false;
    } else A.shakeT = Math.max(A.shakeT, 1.6);
    A.shake += ((A.shakeT < 0 ? 1 + A.anger * .12 : 0) - A.shake) * Math.min(1, dt * 5);
    A.wR += (wr - A.wR) * Math.min(1, dt * rate); A.wL += (wl - A.wL) * Math.min(1, dt * rate); A.cd -= dt;
    A.heat = clamp(A.heat - dt * (A.parts.chimneys ? .6 : 1.2), 0, 100);
  }
  function pourFrom(at, dt) {
    const p = J.ladle.g.localToWorld(V(0, -7, 0)); A.stream += dt * 46; while (A.stream > 1) { A.stream--; const t = Math.max(.8, Math.sqrt(2 * Math.max(6, p.y) / G) * 1.15), to = at.clone().add(V(rnd(-3, 3), 0, rnd(-3, 3))).setY(W.ground(at.x, at.z)); W.puff({ p: p.clone().add(V(rnd(-1.6, 1.6), rnd(-1, 1), rnd(-1.6, 1.6))), v: V((to.x - p.x) / t, (to.y - p.y) / t + G * t / 2, (to.z - p.z) / t), s: rnd(1.3, 2.4), l: t + .1, c: Math.random() < .4 ? '#ffd76a' : '#ff8a24', g: G, hot: true, land: q => { if (Math.random() < .3) W.sparks(q, 2, .9, .5); } }); } if (Math.random() < dt * 7) W.sound('pour', p, 1);
  }

  /* ---- tripped: from here it is a 110 m pole going over, turning about its toes ---- */
  A.trip = () => { let az = null; for (const o of [0, .35, -.35, .7, -.7, 1.1, -1.1]) { const a = A.yaw.x + o, x = A.x.x + Math.sin(a) * 104, z = A.z.x + Math.cos(a) * 104; if (Math.abs(x) < 108 && z > -92 && z < 150) { az = a; break; } } if (az === null) return false; A.topDir = fwd(az); A.topAt = A.pos().addScaledVector(A.topDir, 15); A.top = .05; A.topV = .2; A.stomper = null; for (const f of [A.foot.L, A.foot.R]) { delete f.hold; if (f.t < 1) { f.t = 1; f.p.y = SOLE; } } set('trip', 20); W.sound('roar', V(A.x.x, 80, A.z.x), 1.6); A.hook('trip'); return true; };
  function falling(dt) {
    A.crouch = 50; A.leanTo = .12; A.twistTo = 0; A.off.set(0, 0, 0); A.wL += (1 - A.wL) * Math.min(1, dt * 2.5); A.wR += (1 - A.wR) * Math.min(1, dt * 2.5); A.handL.lerp(local(24, 26).setY(92), Math.min(1, dt * 3)); A.handR.lerp(local(-24, 26).setY(92), Math.min(1, dt * 3));
    A.topV += 1.5 * G / 95 * Math.sin(A.top) * dt; A.top += A.topV * dt; W.quake(A.pos(), .12); let low = 99; const v = V(); for (const j of m.joints) if (j.box && /torso|head|crown|arm|fore|claw|ladle|door|boom|stack/.test(j.name) && A.alive(j)) for (let i = 0; i < 8; i++) { v.copy(j.box.h); if (i & 1) v.x *= -1; if (i & 2) v.y *= -1; if (i & 4) v.z *= -1; v.add(j.box.c).applyMatrix4(j.g.matrixWorld); low = Math.min(low, v.y); }
    if (A.top > .7 && low < .6 || A.top > 1.5) { const hit = V(A.x.x, 0, A.z.x).addScaledVector(A.topDir, 72); for (const k of [30, 52, 74, 94]) W.thud(V(A.x.x, 0, A.z.x).addScaledVector(A.topDir, k), 1.6); W.push(hit, 80, 13, 1.1); W.sound('crash', hit, 1.6); A.hook('slammed', A.kin()); A.boiling = 0; freeze('down'); }
  }

  /* ---- freezing ---- */
  function freeze(pose) { A.boiling = 0; A.freeze = FREEZE; A.pose = pose; A.heat = 100; A.pending = false; A.shake = 0; A.shakeT = 3; A.mode = 'frozen'; A.openTo = 0; for (const f of [A.foot.L, A.foot.R]) if (f.t < 1) { f.t = 1; } W.sound('groan', V(A.x.x, 60, A.z.x), 1.4); for (const v of A.vents) if (A.alive(v.j)) W.steam(A.world(v), 14, 1.5); W.sound('steam', V(A.x.x, 60, A.z.x), 1.3); A.hook('freeze', pose); }
  function wake() { A.freeze = 0; A.heat = 30; A.pose = ''; A.warned = false; A.shakeT = -.01; W.sound('roar', V(A.x.x, 80, A.z.x), 1.4); if (A.foot.L.deep || A.foot.R.deep) { const f = A.foot.L.deep ? A.foot.L : A.foot.R; A.stomper = f; lift(f, A.pos().add(V(Math.cos(A.yaw.x) * f.s * 13, 0, -Math.sin(A.yaw.x) * f.s * 13)), A.yaw.x, 2.2, 13); f.deep = false; } set('idle', 3); A.hook('wake'); }
  A.TEXT = { start: 'Shoot its glowing parts until it overheats', warn: { stomp: 'Its foot is coming down. Get away, or jump as it lands', claw: 'The claw comes down where you stand. Dodge sideways', pour: 'It is about to pour metal. Keep moving', reload: 'Its furnace is open. Shoot it now' }, broken: { chimneys: 'Chimneys down. It cools more slowly now', boom: 'Crane down. It cannot refuel now', doors: 'Doors off. Its furnace is always open now' }, fold: 'It is folding up. Keep clear', last: 'It is a building now. Climb it and break both roof hatches', climbLast: 'Climb to the roof', big: 'Foundry', heart: 'The furnace is going up. Run', hatch: ['One hatch gone. Break the other', 'The roof is open. Drop in'] };
  A.finalMode = 'foundry'; A.playerAt = [-38, 0, 46]; A.throwDir = () => fwd(A.yaw.x);
  A.inside = P => { if (A.mode !== 'foundry' || A.targets.some(t => t.part === 'hatch' && t.hp > 0)) return false; if (P.mode === 'on' && P.at && /head|crown/.test(P.at.j.name)) return true; if (P.p.y > 53) return false; const q = J.head.g.worldToLocal(P.p.clone()); return Math.abs(q.x) < 10 && Math.abs(q.z) < 10; };
  A.isDone = () => A.parts.chimneys && A.parts.boom && A.parts.doors;

  /* ---- hits ---- */
  A.shot = (ray, power, k = 1) => { // returns how much heat it took
    const h = m.shoot(ray, wreck, power); if (!h) return null; const p = A.hitPoint(ray); if (!p) return { heat: 0 }; let best = 0, id = '';
    for (const v of A.vents) if (A.alive(v.j)) { const d = A.world(v).distanceTo(p); if (d < (v.id === 'furnace' ? 12 : 8.5)) { const o = v.id === 'furnace' ? (A.openNow() ? 1.7 : 1) : 1; if (o > best) { best = o; id = v.id; } } }
    const n = (best || .25) * 1.25 * k; if (!['frozen', 'home', 'fold', 'foundry'].includes(A.mode)) boil(n); return { heat: n, vent: id, p };
  };
  A.openNow = () => A.parts.doors || A.open.x > .5;
  A.strike = (t, power = 1) => { // a slam on a part you came for
    if (t.part === 'weak') { t.hp = 0; const p = A.world(t); W.sparks(p, 40, 1.6); W.sound('crash', p, 1); W.steam(p, 8, 1); if (A.mode === 'frozen') A.freeze = Math.min(FREEZE, A.freeze + 12); A.hook('weak'); return true; }
    t.hp -= power; const p = A.world(t); W.sparks(p, 34, 1.5); W.sound('clang', p, 1.2); W.sound('crash', p, .7); W.quake(p, .7); wreck.sparks(p, UP, 60, 20); for (let i = 0; i < 5; i++) wreck.shard(p, rnd(.8, 1.7), '#8d979b', V(rnd(-1, 1), .6, rnd(-1, 1)).normalize(), 24);
    if (t.hp > 0) return false; t.hp = 0; breakOff(t); if (t.part === 'chimneys' && (power > 1 || Fight.cracked > 0)) { const o = A.targets.find(o => o.part === 'chimneys' && o.hp > 0); if (o) { o.hp = 0; breakOff(o); } } return true;
  };
  function breakOff(t) {
    const out = fwd(A.yaw.x), side = V(Math.cos(A.yaw.x), 0, -Math.sin(A.yaw.x)), dir = t.part === 'chimneys' ? out.clone().multiplyScalar(-1).addScaledVector(side, rnd(-.5, .5)) : t.part === 'boom' ? side.clone().addScaledVector(out, -.3) : out.clone().addScaledVector(side, t.id === 'door1' ? .6 : -.6); dir.normalize();
    A.loosen(t.j, { dir, tip: t.part === 'doors' || t.part === 'hatch' ? 0 : .5, speed: t.part === 'doors' ? 9 : t.part === 'hatch' ? 11 : 0, mass: { chimneys: 500, boom: 220, doors: 160, hatch: 90 }[t.part], round: t.part === 'chimneys' });
    const left = A.targets.filter(o => o.part === t.part && o.hp > 0).length; W.sound('groan', A.world(t), 1.3); if (!left && t.part !== 'hatch') { A.parts[t.part] = 1; A.anger++; A.hook('broken', t.part); } else A.hook('piece', t.part, left);
  }

  /* ---- the finale: it sits down and folds into the foundry, then you go in through the roof ---- */
  A.finale = () => { A.freeze = 0; A.pending = false; A.pose = ''; A.mode = 'home'; A.t = 24; A.crouch = TALL; A.leanTo = .08; for (const f of [A.foot.L, A.foot.R]) if (f.deep) { lift(f, A.pos().add(V(Math.cos(A.yaw.x) * f.s * 13, 0, -Math.sin(A.yaw.x) * f.s * 13)), A.yaw.x, 1.8, 13); f.deep = false; } A.fold = 0; A.shake = 0; A.heat = 100; A.openTo = 0; A.boom = 0; A.tip = 0; W.sound('roar', V(A.x.x, 80, A.z.x), 1.6); };
  function foundry(dt, P) {
    if (A.mode === 'home') { // it backs off to open floor first, where there is room to fold
      walkFeet(dt); A.t -= dt; A.wR += (0 - A.wR) * Math.min(1, dt * 3); A.wL += (0 - A.wL) * Math.min(1, dt * 3); A.twistTo = 0; A.off.set(0, 0, 0); A.crouch = TALL; A.leanTo = .08; const h = V(0, 0, -14), c = A.pos(); if (down()) { if (A.t > 0 && (Math.hypot(h.x - c.x, h.z - c.z) > 7 || Math.abs(wrap(A.yaw.x)) > .12)) stride(h, 0); else A.mode = 'fold'; } return; }
    if (A.mode === 'fold') { A.legs = Math.max(0, A.legs - dt / 1.4); A.wR = Math.max(0, A.wR - dt); A.wL = Math.max(0, A.wL - dt); if (A.legs <= 0) { A.fold = Math.min(1, A.fold + dt / 6.5); if (Math.random() < dt * 5) { W.sound(Math.random() < .5 ? 'clang' : 'groan', V(A.x.x, 40, A.z.x), .8); W.dust(local(rnd(-30, 30), rnd(-30, 20)), .8); W.quake(A.pos(), .4); } }
      if (A.fold >= 1) { A.mode = 'foundry'; A.clock = 0; A.bombs = 3; W.thud(A.pos(), 1.6); A.targets = [1, -1].map(s => ({ id: 'hatch' + s, part: 'hatch', j: J['hatch' + s], at: V(0, 3.7, 0), hp: 2 })); A.targets.push({ id: 'heart', part: 'heart', j: J.head, at: V(0, 11, 0), hp: 4, shut: true }); A.vents = [{ j: J.torso, at: V(0, 20, 13), id: 'furnace' }]; A.hook('foundry'); } return; }
    if (A.crumble) return; A.clock += dt; A.bombs -= dt; const roof = P.y > 44; // slag bombs, thrown on a true arc at where you are heading
    if (A.bombs < 0 && !roof) { A.bombs = 2.5; const from = J.torso.g.localToWorld(V(rnd(-14, 14), 44, -8)), t = rnd(2.4, 3.1), to = P.clone().add(V(rnd(-5, 5), 0, rnd(-5, 5))); A.hook('bomb', from, V((to.x - from.x) / t, (to.y - from.y) / t + G * t / 2, (to.z - from.z) / t)); W.sound('boom', from, .5); W.sparks(from, 16, 1.2, .8); }
    A.shakeT -= dt; if (A.shakeT < -1.8) A.shakeT = rnd(4, 6); if (A.shakeT < 0 && !A.warned) { A.warned = true; if (A.hook('riding')) A.hook('shake'); W.sound('groan', A.pos(), 1); } else if (A.shakeT > 0) A.warned = false; A.shake += ((A.shakeT < 0 ? .75 : 0) - A.shake) * Math.min(1, dt * 5);
    if (Math.random() < dt * 4) W.steam(J.torso.g.localToWorld(V(rnd(-14, 14), 38, rnd(-16, -10))), 1, 1.1);
    const heart = A.targets.find(t => t.id === 'heart'); heart.shut = A.targets.some(t => t.part === 'hatch' && t.hp > 0);
  }

  /* ---- put the body where the springs say, then the limbs where they must go ---- */
  function place(dt) {
    m.root.position.set(0, 0, 0); m.root.quaternion.identity(); const L = A.foot.L, R = A.foot.R, live = A.mode !== 'frozen' && A.mode !== 'off';
    if (live) {
      idle += dt; let mx = (L.p.x + R.p.x) / 2, mz = (L.p.z + R.p.z) / 2, my = 0; const up = L.t < 1 ? R : R.t < 1 ? L : null; if (up) { const lead = up === L ? R : L, st = lead.hold !== undefined; mx = mix(up.p.x, lead.p.x, st ? .12 : .3); mz = mix(up.p.z, lead.p.z, st ? .12 : .3); } my = Math.min(0, L.deep && L.t >= 1 || R.deep && R.t >= 1 ? -4 : 0);
      const px = A.x.v, pz = A.z.v; spring(A.x, mx + A.off.x, 2.5, .8, dt); spring(A.z, mz + A.off.z, 2.5, .8, dt); spring(A.y, A.crouch + my, A.mode === 'claw' && A.clock > 1.6 ? 6 : 3.4, .62, dt);
      const ax = (A.x.v - px) / Math.max(dt, .001), az = (A.z.v - pz) / Math.max(dt, .001), s = Math.sin(A.yaw.x), c = Math.cos(A.yaw.x), af = ax * s + az * c, al = ax * c - az * s; // the torso is heavy: it lags when the hips speed up
      spring(A.yaw, A.yaw.x + wrap(L.yaw + wrap(R.yaw - L.yaw) / 2 - A.yaw.x), 2.6, .9, dt); spring(A.lean, A.leanTo - clamp(af * .035, -.16, .16), A.mode === 'claw' && A.clock > 1.6 ? 6.5 : 2.6, .55, dt); spring(A.roll, clamp(al * .03, -.12, .12), 2.4, .4, dt); spring(A.twist, A.twistTo, 2.4, .75, dt);
      spring(A.swing, clamp((L.t < 1 ? -1 : R.t < 1 ? 1 : 0) * .3, -.3, .3), 1.8, .35, dt); spring(A.open, A.openTo || 0, 3, .8, dt);
    }
    const heat = clamp(A.heat / 100, 0, 1), sh = A.shake, w = W.time * 4.1; m.update({ t: A.fold, heat: heat * .66, time: idle }); const low = m.body.position.y, k = A.legs; if (A.fold > .9) A.extra.forEach((o, i) => { if (i > 1) o.visible = false; });
    m.body.position.set(A.x.x + Math.sin(w) * 1.5 * sh * Math.cos(A.yaw.x), mix(low, A.y.x, k) + Math.abs(Math.sin(w * 1.5)) * .7 * sh, A.z.x - Math.sin(w) * 1.5 * sh * Math.sin(A.yaw.x)); m.body.rotation.set(0, A.yaw.x, 0);
    if (k > 0 || sh > 0) { q0.setFromEuler(e0.set(A.lean.x * k, (A.twist.x + Math.sin(w * .8) * .09 * sh) * Math.max(k, .3), (-A.roll.x + Math.sin(w) * .06 * sh) * Math.max(k, .3), 'YXZ')); J.torso.g.quaternion.multiply(q0); }
    if (A.open.x > .01) for (const s of [1, -1]) if (!J['door' + s].off) J['door' + s].g.position.x += s * 6.5 * A.open.x;
    if (A.boom > 0) J.boom.g.quaternion.multiply(q1.setFromEuler(e0.set(-A.boom * 1.1, 0, 0)));
    J.head.g.quaternion.multiply(q1.setFromEuler(e0.set((-A.lean.x * .55 + A.look.y) * k, A.look.x * k, 0, 'YXZ'))); m.root.updateMatrixWorld(true);
    if (k > 0) {
      const f = fwd(A.yaw.x); for (const F of [L, R]) { const n = F.s > 0 ? 'L' : 'R', knee = fwd(F.yaw).multiplyScalar(1).add(V(Math.cos(F.yaw) * F.s * .28, 0, -Math.sin(F.yaw) * F.s * .28)), lw = reach(J['thigh' + n], J['shin' + n], L1, L2, F.p, knee, knee, k); q1.setFromEuler(e0.set(F.t < 1 ? Math.sin(F.t * Math.PI) * .22 : 0, F.yaw, 0, 'YXZ')); J['shin' + n].g.getWorldQuaternion(q0); J['foot' + n].g.quaternion.slerp(q0.invert().multiply(q1), k); }
      for (const [n, s, wt, hand] of [['R', -1, A.wR, A.handR], ['L', 1, A.wL, A.handL]]) { const sw = A.swing.x * s; J['arm' + n].g.quaternion.multiply(q1.setFromEuler(e0.set(sw * k, 0, 0))); J['fore' + n].g.quaternion.multiply(q1.setFromEuler(e0.set(-.12 * k, 0, 0))); if (wt * k > .01) { const back = f.clone().multiplyScalar(-1).add(V(Math.cos(A.yaw.x) * s * .7, .1, -Math.sin(A.yaw.x) * s * .7)); reach(J['arm' + n], J['fore' + n], U1, U2, hand, back, f, ease(wt) * k); } }
      if (A.tip) J.ladle.g.quaternion.multiply(q1.setFromEuler(e0.set(-A.tip * .7, 0, 0)));
    }
    if (A.top > 0) { const ax = V(A.topDir.z, 0, -A.topDir.x); m.root.quaternion.setFromAxisAngle(ax, A.top); m.root.position.copy(A.topAt).sub(A.topAt.clone().applyQuaternion(m.root.quaternion)); }
    m.root.updateMatrixWorld(true);
    A.moveKin(dt);
  }
  // after a retry the parts you broke stay broken
  A.restore = s => { A.spawn(); for (const t of A.targets) if (s.gone.includes(t.id)) { t.hp = 0; t.j.off = true; t.j.g.visible = false; } Object.assign(A.parts, s.parts); A.anger = s.anger; if (s.foundry) { A.legs = 0; A.fold = .98; A.mode = 'fold'; A.heat = 100; } };
  A.save = () => ({ gone: A.targets.filter(t => t.hp <= 0 && !/hatch|heart|weak/.test(t.id)).map(t => t.id).concat(A.isDone() ? ['stack0', 'stack1', 'stack2', 'stack3', 'boom', 'door1', 'door-1'] : []), parts: { ...A.parts }, anger: A.anger, foundry: !!A.isDone() });

  A.step = (dt, P) => {
    if (A.mode === 'off') { wreck.step(dt); return; }
    const c = A.pos(), a = wrap(Math.atan2(P.x - c.x, P.z - c.z) - A.yaw.x - A.twist.x), d = Math.hypot(P.x - c.x, P.z - c.z), hy = J.head.g.matrixWorld.elements[13]; if (A.mode !== 'frozen') { A.look.x += (clamp(a, -.9, .9) - A.look.x) * Math.min(1, dt * 1.6); A.look.y += (clamp(Math.atan2(hy - P.y, Math.max(20, d)) * .7, -.3, .8) - A.look.y) * Math.min(1, dt * 1.6); }
    if (A.top > 0 && A.mode !== 'trip' && A.mode !== 'frozen') { A.top = Math.max(0, A.top - dt * (.12 + Math.sin(Math.min(1, A.top / 1.3) * Math.PI) * .45)); A.handL.lerp(local(24, 30).setY(70), Math.min(1, dt * 2)); A.handR.lerp(local(-24, 30).setY(70), Math.min(1, dt * 2)); if (A.top <= 0) { W.thud(A.pos(), .9); A.t = 1.5; } } // it pushes itself back up
    else if (A.mode === 'trip') falling(dt);
    else if (A.mode === 'home' || A.mode === 'fold' || A.mode === 'foundry') foundry(dt, P);
    else if (A.mode === 'frozen') { A.freeze -= dt; A.heat = 30 + 70 * Math.max(0, A.freeze / FREEZE); if (A.freeze < 3) { A.shake += (.12 - A.shake) * dt * 2; if (Math.random() < dt * 5) W.sound('groan', V(A.x.x, 60, A.z.x), .6); } if (Math.random() < dt * 3.5) { const v = A.vents[Math.random() * A.vents.length | 0]; if (A.alive(v.j)) W.steam(A.world(v), 1, 1.2); } if (A.freeze <= 0) wake(); }
    else {
      if (A.heat >= 100 && !A.pending) { A.pending = true; A.hook('over'); }
      walkFeet(dt); think(dt, P);
      if (A.pending) { A.heat = 100; A.boiling = (A.boiling || 0) + dt; const k = A.clock / slow(); if (A.mode === 'pour' && k > 2.4 && A.t > 1.4) { freeze('pour'); } else if (A.mode === 'claw' && k > 2.6 && A.t > 1) freeze('claw'); else if (A.mode === 'stuck' && A.clock > .8) freeze('stuck'); else if (!['pour', 'claw', 'stomp', 'stuck', 'slump'].includes(A.mode) && down()) { // it is boiling over and swings once more. Where you stand decides how, and so which pose it freezes in
          const c = A.pos(), d = Math.hypot(P.x - c.x, P.z - c.z), off = Math.abs(wrap(Math.atan2(P.x - c.x, P.z - c.z) - A.yaw.x)); if (A.hook('riding') || d > 105 || A.boiling > 9) set('slump', 2); else if (off > .8 || d > 88) { if (A.mode !== 'walk') { A.steps = 1; set('walk', 1); } } else if (W.inPit(P.x, P.z, -4) && d < 62) { if (d > 38) { if (A.mode !== 'walk') { A.steps = 1; set('walk', 1); } } else start('stomp', P); } else start(d < 46 ? 'claw' : 'pour', P); }
        if (A.mode === 'slump' && A.t <= 0) freeze('slump'); }
      if (!A.parts.chimneys && Math.random() < dt * 5) { const i = Math.random() * 4 | 0, j = J['stack' + i]; if (!j.off) { const p = j.g.localToWorld(V(0, 14 + [38, 47, 42, 33][i], 0)); W.puff({ p, v: V(rnd(-1, 1) + 3, rnd(5, 8), rnd(-1, 1)), s: rnd(1.8, 3), l: rnd(3, 5), c: '#857b78', grow: 1.6, drag: .15 }); } }
    }
    Fight.step(dt); place(dt); wreck.step(dt); for (const r of W.bodies) if (r.arm && W.time > r.arm) { r.arm = 0; r.body.collisionFilterMask = 7; }
  };
  return A;
})();
let Giant = Crucible;

/* Giant Hunts: what makes the climb a fight. Works on whichever giant is up: swatting hands, steam vents,
   cold water on hot iron, and tying its legs together. */
const Fight = (() => {
  const W = World, F = { cracked: 0 }, M = T.MeshBasicMaterial, noRay = m => { m.raycast = () => {}; return m; };
  const shade = noRay(new T.Mesh(new T.CircleGeometry(1, 28), new M({ color: '#0a0c0e', transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }))); shade.visible = false; shade.renderOrder = 2; W.scene.add(shade);
  const glow = new M({ color: '#ffb03a' }), grille = new T.MeshStandardMaterial({ color: '#14181b', roughness: .6, flatShading: true }), Zf = V(0, 0, 1), rope = noRay(new T.Mesh(new T.CylinderGeometry(.28, .28, 1, 6), new T.MeshStandardMaterial({ color: '#e8b04a', roughness: .7 }))); rope.visible = false; W.scene.add(rope);
  F.span = (mesh, a, b) => { const d = b.clone().sub(a), L = d.length(); mesh.position.copy(a).addScaledVector(d, .5); mesh.scale.set(1, L, 1); mesh.quaternion.setFromUnitVectors(UP, d.divideScalar(L || 1)); };
  const dirTo = (j, n) => n.clone().transformDirection(j.g.matrixWorld), at = (j, p) => p.clone().applyMatrix4(j.g.matrixWorld), inv = new T.Matrix4(), local = (j, n) => n.clone().transformDirection(inv.copy(j.g.matrixWorld).invert());
  let S, vents = [], weak = [], wet = null; F.tied = {};

  F.spawn = () => {
    S = F.s = { cd: 9, ph: '', t: 0 }; shade.visible = false; F.cracked = 0; F.tied = {}; rope.visible = false; for (const w of weak) W.toss(w.mesh); weak = []; for (const v of vents) W.toss(v.mesh); wet = null; vents = F.vents = [];
    for (const [name, x, y, z, up] of Giant.steamAt || []) { // each vent is set into the real surface by a ray from outside
      const j = Giant.rig.named[name]; if (!j || !j.box) continue; const c = at(j, j.box.c.clone().add(V(0, up || 0, 0))), d = dirTo(j, V(x, y, z).normalize()), h = Player.cast(c.clone().addScaledVector(d, 60), d.clone().negate(), 75, Giant.meshes.filter(o => o.part.j === j)); if (!h) continue;
      const g = noRay(new T.Mesh(new T.CylinderGeometry(2.1, 2.5, .7, 10).rotateX(Math.PI / 2), grille)), n = local(j, h.n), p = j.g.worldToLocal(h.p.clone()); g.position.copy(p).addScaledVector(n, .2); g.quaternion.setFromUnitVectors(Zf, n); j.g.add(g); vents.push({ j, p, n, mesh: g, off: vents.length * 1.37 });
    }
  };

  /* ---- its free hand comes for you ---- */
  const under = (j, top) => { for (; j; j = j.parent) if (j === top) return true; return false; };
  function swat(dt) {
    const G0 = Giant, U = Player, froze = G0.mode === 'frozen'; if (S.ph && !froze && G0.mode !== 'idle') { S.ph = ''; shade.visible = false; S.cd = 6; return; }
    if (!S.ph) {
      if (U.mode !== 'on' || !(froze || G0.mode === 'idle') || (froze && G0.freeze > G0.FREEZE - 7) || (froze && G0.freeze < 4) || G0.top) return; S.cd -= dt; if (S.cd > 0) return;
      const J = G0.rig.named, limb = s => J[s > '9' ? 'arm' + s : 'ten' + s + '1'], opts = (G0.hands ? G0.hands() : ['L', 'R']).filter(s => limb(s) && G0.alive(limb(s)) && !under(U.at.j, limb(s))).map(s => ({ s, d: limb(s).g.getWorldPosition(V()).distanceTo(U.p) })).filter(o => o.d < (o.s > '9' ? G0.reach + 7 : 60) && o.d > 9).sort((a, b) => a.d - b.d); if (!opts.length) { S.cd = .8; return; }
      Object.assign(S, { ph: 'wind', t: 0, s: opts[0].s, j: U.at.j, p: U.at.p.clone(), n: U.at.n.clone(), h0: G0['hand' + opts[0].s].clone(), w0: G0['w' + opts[0].s] }); if (S.w0 < .05) G0['hand' + S.s].copy((J['claw' + S.s] || J['fore' + S.s] || J['ten' + S.s + '7']).g.getWorldPosition(V())); W.sound('groan', U.p, 1); G0.hook('swat'); return;
    }
    S.t += dt; const hand = G0['hand' + S.s], w = 'w' + S.s; if (!G0.alive(S.j)) { S.ph = 'back'; S.t = 0; }
    if (S.ph === 'wind' && S.t < .75 && U.mode === 'on') { S.j = U.at.j; S.p.copy(U.at.p); S.n.copy(U.at.n); }
    const a = at(S.j, S.p), n = dirTo(S.j, S.n), near = k => 1 - Math.exp(-dt * k);
    if (S.ph === 'wind') { G0[w] += (1 - G0[w]) * near(5); hand.lerp(a.clone().addScaledVector(n, 24), near(4)); const k = Math.min(1, S.t / 1.35); shade.visible = true; shade.position.copy(a).addScaledVector(n, .5); shade.quaternion.setFromUnitVectors(Zf, n); shade.scale.setScalar(12 - 4 * k); shade.material.opacity = .15 + .5 * k; if (S.t > 1.4) { S.ph = 'hit'; S.t = 0; S.from = hand.clone(); W.sound('jet', a, 1.4); } }
    else if (S.ph === 'hit') { const k = Math.min(1, S.t / .24); hand.lerpVectors(S.from, a.clone().addScaledVector(n, 7), k * k); if (k >= 1) {
      S.ph = 'rest'; S.t = 0; shade.visible = false; W.quake(a, 1); W.sound('clang', a, 1.4); W.sound('boom', a, .8); W.sparks(a, 26, 1.4); const spot = U.mode === 'on' ? U.surf : U.mid();
      if (spot && spot.distanceTo(a) < 7.5) { if (U.safe <= 0) { U.hurt(18, 'swat'); if (U.mode === 'on') U.letGo(n.clone().multiplyScalar(17).add(V(rnd(-5, 5), 9, rnd(-5, 5)))); U.no = .55; } }
      else { const g = noRay(new T.Mesh(new T.IcosahedronGeometry(2.3, 0), glow)); g.scale.z = .22; g.position.copy(S.p); g.quaternion.setFromUnitVectors(Zf, S.n); S.j.g.add(g); const t = { id: 'weak' + W.time, part: 'weak', j: S.j, at: S.p.clone(), hp: 1 }; G0.targets.push(t); weak.push({ t, mesh: g, l: 16 }); G0.hook('dent'); } } }
    else if (S.ph === 'rest') { if (S.t > .8) { S.ph = 'back'; S.t = 0; } }
    else { hand.lerp(S.h0, near(3)); G0[w] += (S.w0 - G0[w]) * near(3); if (S.t > 1.3) { S.ph = ''; S.cd = rnd(4.5, 7) * (1 - G0.anger * .12); } }
  }

  /* ---- steam vents: a hiss, then a blast that throws you up ---- */
  const LAP = 5.6; function steam(dt) {
    const U = Player; for (const v of vents) {
      if (!Giant.alive(v.j)) continue; v.mesh.visible = Giant.fold < .02; if (!v.mesh.visible || Giant.mode === 'off') continue; const k = (W.time + v.off) % LAP, p = at(v.j, v.p), n = dirTo(v.j, v.n);
      if (k > 3.3 && k < 4.2) { if (Math.random() < dt * 16) W.puff({ p: p.clone(), v: n.clone().multiplyScalar(7).add(V(rnd(-1, 1), 1, rnd(-1, 1))), s: .7, l: .6, c: '#cfc8c0', grow: 1.5 }); if (!v.hiss) { v.hiss = 1; W.sound('steam', p, .35); } }
      else if (k >= 4.2) { if (v.hiss) { v.hiss = 0; v.done = false; W.sound('steam', p, 1); W.sound('jet', p, .8); } for (let i = 0; i < 2; i++) if (Math.random() < dt * 45) W.puff({ p: p.clone(), v: n.clone().multiplyScalar(rnd(22, 34)).add(V(rnd(-4, 4), rnd(0, 5), rnd(-4, 4))), s: rnd(.8, 1.5), l: rnd(.5, .9), c: '#d8d2ca', grow: 2.2, drag: 1 });
        const r = U.mid().sub(p), a = r.dot(n), side = r.addScaledVector(n, -a).length(); if (!v.done && !U.dead && a > -2 && a < 14 && side < 4.6) { v.done = true; if (U.safe <= 0) { U.hurt(7, 'steam'); U.warm(9); } const push = n.clone().multiplyScalar(9).add(V(0, 26, 0)); if (U.mode === 'on') { U.sv.multiplyScalar(.3); U.letGo(push); } else { U.v.copy(push); U.mode = 'air'; } U.no = .7; Giant.hook('blast'); } }
    }
  }

  /* ---- cold water on hot iron: the outside shrinks faster than the inside, and it cracks ---- */
  W.onBurst = (r, d) => { wet = { t: 1.1, p: V(r.home.x, 0, r.home.z), d: d.clone() }; };
  function water(dt) {
    if (F.cracked > 0) { F.cracked -= dt; if (Math.random() < dt * 5) { const t = Giant.targets.find(t => t.hp > 0 && Giant.alive(t.j)); if (t) W.sparks(Giant.world(t), 2, .7); } } if (!wet) return; wet.t -= dt; if (wet.t > 0) return; const c = Giant.pos().sub(wet.p), L = c.length(), hit = L < 58 && c.dot(wet.d) / (L || 1) > -.2; wet = null; if (!hit || /home|fold|foundry|ship|off/.test(Giant.mode)) return;
    const hot = Giant.mode === 'frozen' || Giant.heat > 55; for (const j of Giant.rig.joints) if (j.box && Giant.alive(j) && Math.random() < .5) W.steam(at(j, j.box.c), 3, 1.5); W.sound('steam', Giant.pos().setY(40), 1.6); if (Giant.mode === 'frozen') Giant.freeze = Math.max(6, Giant.freeze - 8); else Giant.heat = Math.max(5, Giant.heat - 30); if (!hot) { Giant.hook('wetcold'); return; }    F.crack(); }
  F.crack = () => { F.cracked = 50; for (const t of Giant.targets) if (t.hp > 1) t.hp = 1; W.sound('crash', Giant.pos().setY(60), 1.5); W.quake(Giant.pos(), 1); Giant.hook('cracked');
  };

  /* ---- a cable round both legs. The next step it takes is its last for a while ---- */
  F.leg = j => { for (const s of ['L', 'R']) for (const n of ['shin', 'thigh']) if (under(j, Giant.rig.named[n + s])) return s; return null; };
  F.tie = s => { if (!Giant.tieable || !Giant.tieable.test(Giant.mode)) return false; F.tied[s] = 1; F.tieT = 26; const both = F.tied.L && F.tied.R; Giant.hook('tie', both); W.sound('clang', Giant.pos().setY(12), .7); return true; };
  function legs(dt) {
    const n = (F.tied.L ? 1 : 0) + (F.tied.R ? 1 : 0); if (!n) { rope.visible = false; return; } F.tieT -= dt; const J = Giant.rig.named, a = J.shinL.g.localToWorld(V(0, -14, 0)), b = J.shinR.g.localToWorld(V(0, -14, 0)); rope.visible = true; if (n === 1) { const s = F.tied.L ? a : b; F.span(rope, s, V(s.x * .5 + Player.p.x * .5, 0, s.z * .5 + Player.p.z * .5).sub(s).setLength(14).add(s).setY(.3)); } else F.span(rope, a, b);
    if (F.tieT <= 0 || /home|fold|foundry|ship|off/.test(Giant.mode)) { F.tied = {}; return; }
    if (n === 2) for (const f of [Giant.foot.L, Giant.foot.R]) if (f.t > .3 && f.t < .95 && !/frozen|trip|stuck/.test(Giant.mode)) { F.tied = {}; if (!Giant.trip()) Giant.hook('snap'); break; }
  }
  F.step = dt => { swat(dt); steam(dt); water(dt); legs(dt); for (const w of [...weak]) { w.l -= dt; if (w.t.hp <= 0 || w.l <= 0 || Giant.mode === 'off') { w.mesh.parent?.remove(w.mesh); weak.splice(weak.indexOf(w), 1); const i = Giant.targets.indexOf(w.t); if (i >= 0) Giant.targets.splice(i, 1); } } };
  return F;
})();

/* Giant Hunts: your mech. Runs, jumps and drives on the ground, and holds on to any surface of the giant.
   On the giant it is pinned to one part in that part's own space, so it moves with it. How hard it is to hold on
   comes from the real acceleration of that spot. */
const Player = (() => {
  const W = World, U = { id: 'temper', mode: 'ground' }, ray = new T.Raycaster(), q0 = new T.Quaternion(), q1 = new T.Quaternion(), e0 = new T.Euler(), m0 = new T.Matrix4();
  const PG = 21, shots = U.shots = []; // jump jets make its own fall quicker than free fall
  let rig, grp, walk = 0, alt = 0, phase = 0;
  const bolt = new T.IcosahedronGeometry(1, 0).scale(1, 1, 3.2), boltM = new T.MeshBasicMaterial({ color: '#ffffff' }), foeM = new T.MeshBasicMaterial({ color: '#ff8a24' }), rock = new T.IcosahedronGeometry(2.3, 0), pool = [];

  // what each mech is good at. Everything not named here is 1
  const TRAITS = U.TRAITS = { awl: ['Climbs fastest', { climb: 1.35 }], rivet: ['Holds on through shaking', { grip: .45 }], chisel: ['Slams crack nearby parts', { slam: 2, climb: .9 }], burnish: ['Burns hurt it less', { burn: .3 }], flint: ['Shots heat it faster', { shot: 1.3 }], vise: ['Strongest grip', { grip: .3, climb: .95 }], cinder: ['Long cable', { reach: 1.45 }], shear: ['Fast cable', { reel: 1.6 }], rasp: ['Climbs cooler', { cost: .6 }], spindle: ['Swings further', { reel: 1.25, swing: 1.6 }], tongs: ['Holds on through shaking', { grip: .5 }], temper: ['Good at everything', { climb: 1.08, cool: 1.1, jump: 1.05, shot: 1.05 }], quench: ['Cools fastest', { cool: 1.8 }], grout: ['Tough hull', { hull: 1.35 }], updraft: ['Falls slowly', { fall: .55 }], billet: ['Tough hull', { hull: 1.4, climb: .92 }], hydrant: ['Cools fast', { cool: 1.55 }], ingot: ['Hits hard, climbs slowly', { slam: 3, climb: .8 }], brazier: ['Shots heat it faster', { shot: 1.4, cool: .9 }], thresher: ['Slams hit twice as hard', { slam: 2 }], mattock: ['Slams hit twice as hard', { slam: 2, hull: 1.1 }], contrail: ['Jumps furthest', { jump: 1.5 }], coil: ['Long, fast cable', { reach: 1.25, reel: 1.3 }], maul: ['Hits hardest', { slam: 3, run: .9 }], piston: ['Hits hardest, drives fast', { slam: 3, drive: 1.2, climb: .85 }], ricket: ['Drives fastest', { drive: 1.35 }], flux: ['Sticks to anything', { grip: .3, climb: 1.05 }], bodkin: ['Climbs cooler', { cost: .65 }], soffit: ['Glides when it falls', { fall: .45 }], suture: ['Tough for its size', { hull: 1.5 }], mangle: ['Jumps far, climbs fast', { jump: 1.2, climb: 1.15 }], tackle: ['Longest cable', { reach: 1.6 }], clamp: ['Strong grip, tough shell', { grip: .45, hull: 1.15 }], grader: ['Burns hurt it less', { burn: .35, hull: 1.1 }], gimlet: ['Jumps very far', { jump: 1.45 }], hopper: ['Toughest hull, runs slowly', { hull: 1.5, run: .92 }], shackle: ['Climbs fast for its size', { climb: 1.3 }], rampart: ['Slams hit twice as hard', { slam: 2, hull: 1.15 }], bugle: ['Shots heat it faster', { shot: 1.35 }], kiln: ['Hits hard, burns hurt it less', { slam: 2, burn: .5, climb: .92 }] };
  U.trait = id => TRAITS[id][0];
  U.spawn = id => {
    W.toss(grp); U.id = id; rig = U.rig = Mechs.buildMech(id); grp = new T.Group(); grp.add(rig.root); W.scene.add(grp); const h = W.size = U.h = rig.spec.height, s = Math.pow(h / 9, .69);
    Object.assign(U, { r: clamp(h * .2, .8, 2.6), run: 11 * Math.pow(s, -.4), drive: 30 * Math.pow(s, -.25), climb: 7 * Math.pow(s, -.3), max: 100 * Math.pow(s, .45), mode: 'ground', p: V(...Giant.playerAt), v: V(), n: V(0, 1, 0), yaw: Math.PI, heat: 10, downT: 0, dash: 0, safe: 0, slam: 0, slamCd: 0, gun: 0, act: V(), at: null, no: 0, acc: 0, sv: V(), sa: V(), grip: 0, hitT: 0, air: 0, fell: 0, dead: false, slump: 0, hopT: 0, prog: 1, touch: 0, calm: 0, inside: false, stat: { slams: 0, falls: 0, over: 0, time: 0 } }); const k = U.k = Object.assign({ climb: 1, grip: 1, cost: 1, slam: 1, burn: 1, shot: 1, reach: 1, reel: 1, swing: 1, jump: 1, cool: 1, hull: 1, fall: 1, run: 1, drive: 1 }, TRAITS[id] && TRAITS[id][1]); Loot.wear(rig, h, k); U.run *= k.run; U.drive *= k.drive; U.climb *= k.climb; U.max *= k.hull; U.rope = null; cable.visible = hook.visible = false; U.hull = U.max; for (const x of shots) W.scene.remove(x.mesh); shots.length = 0;
  };
  U.mid = () => U.mode === 'on' ? U.p.clone() : V(U.p.x, U.p.y + U.h * .5, U.p.z);
  const cast = (o, d, far, list) => { ray.set(o, d); ray.far = far; ray.near = 0; const h = ray.intersectObjects(list || Giant.live(), false)[0]; if (!h) return null; const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); if (n.dot(d) > 0) n.negate(); return { p: h.point, n, d: h.distance, j: h.object.part.j, k: h.object.part.armour }; };
  U.cast = cast;
  const warm = n => { U.heat = Math.min(100, U.heat + n); if (U.heat >= 100 && U.downT <= 0) { U.downT = 2.4; U.stat.over++; if (U.mode === 'on') letGo(V()); W.sound('steam', U.mid(), .7); W.steam(U.mid(), 10, .6); U.hook('over'); } };
  U.warm = warm;
  U.hurt = (n, why) => { if (U.safe > 0 || U.dead || U.hitT > 0 && why !== 'burn' && why !== 'fall') return false; U.calm = 0; if (why === 'burn') n *= U.k.burn; U.hull -= n * .75 * U.max / 100; if (why === 'fall') U.hull = Math.max(U.hull, 5); if (why !== 'burn') { U.hitT = 1; W.quake(U.mid(), .6); W.sound('clang', U.mid(), .8); } U.hook('hurt', why); if (U.hull <= 0) { U.hull = 0; U.dead = true; if (U.mode === 'on') letGo(V()); U.downT = 99; U.hook('dead'); } return true; };
  function letGo(push) { if (U.mode !== 'on') return; U.p.addScaledVector(U.n, U.r * .6).addScaledVector(UP, -U.h * .3); U.v.copy(U.sv).clampLength(0, 30).add(push); U.mode = 'air'; U.at = null; U.no = .35; U.air = 0; }
  U.letGo = letGo;
  // what it holds is about to come off: it takes hold of the part behind
  U.shift = j => { if (U.mode !== 'on') return; const o = U.at, p = o.p.clone().applyMatrix4(o.j.g.matrixWorld), n = o.n.clone().transformDirection(o.j.g.matrixWorld); U.at = { j, p: j.g.worldToLocal(p), n: n.transformDirection(m0.copy(j.g.matrixWorld).invert()) }; U.last = null; };
  /* ---- the cable: a real pendulum. It can only pull, never push ---- */
  const cable = new T.Mesh(new T.CylinderGeometry(.13, .13, 1, 5), new T.MeshStandardMaterial({ color: '#20262a', roughness: .5 })), hook = new T.Mesh(new T.ConeGeometry(.5, 1.6, 5).rotateX(Math.PI / 2), new T.MeshStandardMaterial({ color: '#ffd23f', flatShading: true })); for (const o of [cable, hook]) { o.visible = false; o.raycast = () => {}; W.scene.add(o); }
  U.REACH = () => 78 * U.k.reach;
  U.cable = h => { // h: { p, j, tie }
    if (U.rope || U.downT > 0 || U.dead || U.heat > 92) return; warm(5); W.sound('jet', U.mid(), .6); U.rope = { j: h.j, p: h.j ? h.j.g.worldToLocal(h.p.clone()) : h.p.clone(), fly: 0, L: 0, tie: h.tie }; };
  U.anchor = () => { const r = U.rope; return r.j ? r.p.clone().applyMatrix4(r.j.g.matrixWorld) : r.p.clone(); };
  U.unhook = () => { if (!U.rope) return; if (U.rope.on && U.mode === 'air') { U.v.y += 3; warm(1); } U.rope = null; cable.visible = hook.visible = false; };
  function pull(dt, I) {
    const r = U.rope; if (!r) return; if (r.j && !Giant.alive(r.j)) return U.unhook(); const a = U.anchor(), o = U.mid(), d = a.clone().sub(o), L = d.length(); r.fly += dt * 190;
    if (!r.on) { if (r.fly < L) return; r.on = true; W.sound('clang', a, .6); W.sparks(a, 5, .6); if (r.tie) { Fight.tie(r.tie); U.unhook(); return; } r.L = L; if (U.mode === 'on') letGo(U.n.clone().multiplyScalar(7).add(V(0, 5, 0))); else if (U.mode === 'ground') { U.v.y = Math.max(U.v.y, 9); U.p.y += .2; } U.mode = 'air'; U.air = .2; U.no = .3; return; }
    if (U.mode !== 'air') { if (U.mode === 'on' || U.p.y < 1 && !U.wet) U.unhook(); return; }
    d.divideScalar(L); r.L = Math.max(4, Math.min(r.L, L + .5) - dt * 15 * U.k.reel); const m = I.move.clone().addScaledVector(d, -I.move.dot(d)); U.v.addScaledVector(m, dt * 13 * U.k.swing); // reeling in and pumping
    if (L > r.L) { const out = U.v.dot(d); if (out < (L - r.L) * 4) U.v.addScaledVector(d, Math.min((L - r.L) * 4, 26) - out); } U.v.clampLength(0, 46); warm(2.2 * dt); if (L < U.r + 5 && r.j) { U.no = 0; seek(d, 7); if (U.mode === 'on') U.unhook(); } else if (L < 7) U.unhook();
  }
  function drawCable() { const r = U.rope; if (!r) { cable.visible = hook.visible = false; return; } const o = muzzle(), a = U.anchor(), d = a.clone().sub(o), L = d.length(); if (!r.on) a.copy(o).addScaledVector(d, Math.min(1, r.fly / L)); Fight.span(cable, o, a); hook.position.copy(a); hook.quaternion.setFromUnitVectors(V(0, 0, 1), d.divideScalar(L)); cable.visible = hook.visible = true; }

  const TMP = V();
  function attach(h) { U.surf = h.p.clone(); U.at = { j: h.j, p: h.j.g.worldToLocal(h.p.clone()), n: h.n.clone().transformDirection(m0.copy(h.j.g.matrixWorld).invert()) }; U.last = null; if (U.mode !== 'on') { U.mode = 'on'; const v = U.v.length(); if (v > 34) U.hurt((v - 34) * .8, 'fall'); W.sound('step', h.p, 1); U.n.copy(h.n); U.sv.set(0, 0, 0); U.grab = .2; U.hook('grab'); } }
  // looks for something to hold: ahead, along the way it is moving, and under its feet
  function seek(dir, more = 0) { if (U.no > 0 || Giant.mode === 'off' || U.dead) return; const o = U.mid(), R = U.r + 1.6, L = []; if (dir.lengthSq() > .01) L.push(dir.clone().normalize()); const f = V(Math.sin(U.yaw), 0, Math.cos(U.yaw)); L.push(f); if (U.v.lengthSq() > 4) L.push(U.v.clone().normalize()); L.push(V(0, -1, 0), V(f.x, .8, f.z).normalize()); if (Giant.perch) L.push(V(0, 1, 0)); for (const d of L) { const h = cast(o, d, d.y < -.9 ? U.h * .5 + 1.2 : R + more + U.v.length() * .03); if (h) { const from = U.mid(), gap = h.p.distanceTo(from); attach(h); if (gap > U.r + 2) { U.hopT = HOP; U.from = from; U.fromM = h.j.g.matrixWorld.clone().invert(); } return; } } }

  U.step = (dt, I) => { // I: move (world x, z), up/right on the wall, jump, slam, dash, drive, fire, aim
    const S = U.stat; for (const k of ['no', 'dash', 'safe', 'slamCd', 'gun', 'hitT', 'grab']) U[k] = Math.max(0, (U[k] || 0) - dt); if (U.dead) I = { move: V(), wall: [0, 0] };
    if (U.downT > 0) { U.downT -= dt; U.heat = Math.max(35, U.heat - dt * 27); if (U.downT <= 0) U.hook('up'); I = { move: V(), wall: [0, 0] }; }
    const mv = I.move, going = mv.length() > .1; U.driving = false;
    if (U.mode === 'on') on(dt, I); else {
      if (going && U.dash <= 0) { const a = Math.atan2(mv.x, mv.z); U.yaw += wrap(a - U.yaw) * Math.min(1, dt * (U.mode === 'air' ? 5 : 12)); }
      const inPit = W.ground(U.p.x, U.p.z) < 0, wet = W.swim && W.swim(U.p.x, U.p.z, U.p.y - .2); if (wet && !U.wet) { W.splash(V(U.p.x, 0, U.p.z), clamp(-U.v.y / 26, .35, 1)); U.heat = 0; if (U.v.y < -14) U.hurt(7, 'fall'); U.hook('swim'); } U.wet = wet; if (wet) { U.v.y = Math.max(U.v.y, -9); warm(-30 * dt); U.heat = Math.max(0, U.heat); } if (I.dash && U.dash <= 0 && U.mode === 'ground') { const a = going ? Math.atan2(mv.x, mv.z) : U.yaw; U.act.set(Math.sin(a), 0, Math.cos(a)); U.dash = .36; U.safe = .3; warm(9); W.sound('jet', U.p, 1); }
      U.driving = !!I.drive && !wet && U.dash <= 0 && going && U.mode === 'ground'; const top = U.driving ? U.drive : U.run * (wet ? .62 : 1) * (I.fire ? .75 : 1), k = U.mode === 'air' ? 1.6 : U.driving ? 3.2 : 8;
      if (U.dash > 0) { U.v.x = U.act.x * 42; U.v.z = U.act.z * 42; } else { const q = Math.min(1, dt * k); if (U.mode === 'ground' || going) { U.v.x += (mv.x * top - U.v.x) * q; U.v.z += (mv.z * top - U.v.z) * q; } }
      if (I.jump && (U.mode === 'ground' || U.air < .12) && U.no <= 0) { U.v.y = Math.sqrt(2 * PG * 11.5 * U.k.jump) * (wet && W.ships ? 1.22 : 1); U.mode = 'air'; U.air = .2; warm(4); W.sound('jet', U.p, 1); for (let i = 0; i < 7; i++) W.puff({ p: U.p.clone().add(V(rnd(-1, 1), .5, rnd(-1, 1))), v: V(rnd(-5, 5), rnd(-4, 1), rnd(-5, 5)), s: rnd(.4, 1), l: .5, c: '#ffd9a8', grow: 1 }); }
      if (U.mode === 'air') { U.v.y -= PG * (U.v.y < 0 && !U.rope ? U.k.fall : 1) * dt; U.air += dt; }
      pull(dt, I); if (U.mode === 'on') return tail(dt, I); const vy = U.v.y; U.p.addScaledVector(U.v, dt); collide(vy); if (U.mode === 'air' && !(U.rope && U.rope.on && U.v.dot(U.n) > 0 && U.air < 1)) seek(mv, going ? 2 : 0); else if (going && !U.driving && U.dash <= 0 && U.touch > .18) seek(mv, 9);
      U.heat = Math.max(0, U.heat - dt * (I.fire ? 2 : 9) * U.k.cool); if ((U.calm = (U.calm || 0) + dt) > 7 && !U.dead) U.hull = Math.min(U.max, U.hull + dt * U.max * .025);
      if (U.mode === 'ground' && !inPit && W.onChannel(U.p)) { U.hurt(16 * dt, 'burn'); warm(26 * dt); if (Math.random() < dt * 20) W.sparks(U.p, 2, .6, .6); }
      for (const p of W.pools) if (p.hot && U.p.y < W.ground(p.x, p.z) + 1.5 && Math.hypot(U.p.x - p.x, U.p.z - p.z) < p.r) { U.hurt(15 * dt, 'burn'); warm(24 * dt); if (Math.random() < dt * 20) W.sparks(U.p, 2, .6, .6); }
    }
    tail(dt, I);
  };
  function tail(dt, I) {
    if (U.mode === 'on') pull(dt, I); if (I.slam && U.slamCd <= 0) { U.slam = .32; U.slamCd = .75; U.slamHit = false; } if (U.slam > 0) { U.slam -= dt; if (U.slam < .16 && !U.slamHit) { U.slamHit = true; strike(); } }
    if (I.fire && U.gun <= 0 && U.slam <= 0 && !U.driving && I.aim) fire(I.aim); fly(dt); pose(dt, I); drawCable();
  }

  // a short jet hop to the best hold near by in the direction it is pushing
  const HOP = .34; function hop(s, n, dir) {
    let best = null, bs = 1.2; const o = s.clone().addScaledVector(n, 1); const up = dir.y > .3;
    for (const out of [1.5, 4, 8]) for (const f of [2, 5, 9, 14]) for (const side of [0, 3.5, -3.5, 8, -8]) { const q = s.clone().addScaledVector(n, out).addScaledVector(dir, f).addScaledVector(V().crossVectors(n, dir), side), v = q.clone().sub(o), L = v.length(); v.divideScalar(L); const wall = cast(o, v, L); const L2 = wall ? [wall] : [cast(q, n.clone().negate(), out + 5), cast(q, dir, 4), up ? cast(q, V(0, -1, 0), 5) : null]; for (const h of L2) { if (!h) continue; const m = h.p.clone().sub(s), go = m.dot(dir), sc = go - m.length() * .3 - (h.j === U.lastHop && go < 4 ? 1 : 0) + (h.n.y > .62 ? .8 : 0) - (h.n.y < -.5 ? 1.5 : 0); if (go > 1 && sc > bs) { bs = sc; best = h; } } }
    if (!best) return null; attach(best); U.hopT = HOP; U.from = U.p.clone(); U.fromM = best.j.g.matrixWorld.clone().invert(); warm(3); W.sound('jet', U.p, .5); return best;
  }

  /* ---- on the giant ---- */
  function on(dt, I) {
    const a = U.at; if (!a || !Giant.alive(a.j)) return letGo(V()); let s = a.p.clone().applyMatrix4(a.j.g.matrixWorld), n = a.n.clone().transformDirection(a.j.g.matrixWorld);
    // the spot's own speed and acceleration, smoothed over about a tenth of a second
    if (U.last) { const v = s.clone().sub(U.last).divideScalar(dt), k = Math.min(1, dt * 11); TMP.copy(U.sv); U.sv.lerp(v, k); U.sa.lerp(U.sv.clone().sub(TMP).divideScalar(dt), k); } else U.sa.set(0, 0, 0);
    const flat = U.flat = n.y > .62, up = flat ? null : UP.clone().addScaledVector(n, -n.y).normalize(), pull = U.sa.clone().add(V(0, G, 0)).length() / G; // 1 when it stands still
    let d = V(); if (flat) { d.copy(I.move); d.addScaledVector(n, -d.dot(n)); if (d.lengthSq() > .02) U.yaw += wrap(Math.atan2(d.x, d.z) - U.yaw) * Math.min(1, dt * 12); } else { const right = V().crossVectors(up, n); d.addScaledVector(up, I.wall[1]).addScaledVector(right, I.wall[0]); U.yaw = Math.atan2(-n.x, -n.z); }
    const sp = Math.min(1, d.length()); U.moving = sp > .1; const shaky = Math.max(0, pull - 1.25) * (Giant.hold ?? 1), under = n.y < -.35 ? 1.6 : 1, oven = U.inside ? 8 : 0;
    U.grip = flat ? shaky * 5 - 8 : (sp > .1 ? 2.6 * under * U.k.cost : -3 * U.k.cool) + shaky * 9 * under * U.k.grip * (a.j.jet ? .3 : 1); warm((Math.min(26, U.grip) + oven) * dt); U.heat = Math.max(0, U.heat); if (U.mode !== 'on') return;
    if (I.jump && !U.grab) { const k = U.moving ? d.clone().normalize() : flat ? V() : n.clone(); warm(7); W.sound('jet', U.p, 1); if (flat) return letGo(k.multiplyScalar(U.run).add(V(0, 19 * Math.sqrt(U.k.jump), 0))); return letGo(U.moving ? k.multiplyScalar(14.5 * Math.sqrt(U.k.jump)).addScaledVector(n, 3.5).add(V(0, 4, 0)) : n.clone().multiplyScalar(13).add(V(0, 11, 0))); }
    U.hopT = Math.max(0, (U.hopT || 0) - dt); if (U.moving && U.slam <= 0 && U.hopT <= 0) {
      const s0 = s.clone(), dir0 = d.clone().normalize();
      const dir = d.clone().normalize(), go = sp * (flat ? U.run * .85 : U.climb) * dt; phase += go * (flat ? .55 : .8) * 9 / U.h;
      let h = cast(s.clone().addScaledVector(n, 1.2).addScaledVector(dir, -.3), dir, 1.1 + go + .3); // a face in the way: step on to it
      if (!h) { const c = s.clone().addScaledVector(dir, go); h = cast(c.clone().addScaledVector(n, 2.4), n.clone().negate(), 5.4); // the same face, or one just past a seam
        if (!h) h = cast(c.clone().addScaledVector(dir, .5).addScaledVector(n, -1.1), dir.clone().negate(), 3.2); // over the edge and round the corner
        if (!h) h = cast(c.clone().addScaledVector(dir, 2.6).addScaledVector(n, 2), n.clone().negate(), 6); } // across a gap
      if (h) { attach(h); s = h.p; n = h.n; } else if (flat) { const t = hop(s, n, dir); if (!t) return letGo(dir.multiplyScalar(U.run * .8)); s = t.p; n = t.n; }
      // no way on, or it only shuffles in a corner: hop over what is in the way
      U.prog = mix(U.prog === undefined ? 1 : U.prog, clamp(s.clone().sub(s0).dot(dir0) / go, -1, 1), Math.min(1, dt * 4)); U.hopNo = Math.max(0, (U.hopNo || 0) - dt); if (U.prog < .25 && U.hopT <= 0 && !U.hopNo) { U.prog = 1; U.hopNo = .5; if (U.stuckAt && U.stuckAt.distanceTo(U.p) < 3) { if (++U.stuckN === 3) U.hook('stuck'); } else { U.stuckAt = U.p.clone(); U.stuckN = 0; } const t = hop(s, n, dir0); if (t) { s = t.p; n = t.n; } }
    }
    U.last = s.clone(); if (U.at && U.at.j !== a.j) U.last = null; const at = U.at; if (at) { U.last = at.p.clone().applyMatrix4(at.j.g.matrixWorld); }
    U.n.lerp(n, Math.min(1, dt * 12)).normalize(); U.p.copy(s).addScaledVector(U.n, flat ? U.h * .5 : U.h * .17); if (U.hopT > 0) { const k = 1 - U.hopT / HOP; U.p.lerpVectors(U.from.applyMatrix4(U.fromM.clone().premultiply(m0.copy(U.at.j.g.matrixWorld))).clone(), U.p.clone(), ease(k)).addScaledVector(U.n, Math.sin(k * Math.PI) * 2.2); U.fromM.copy(U.at.j.g.matrixWorld).invert(); } U.surf = s; U.v.copy(U.sv);
    // the ground can come up to meet it
    if (s.y < 1.2 && !flat && I.wall[1] < -.2) { letGo(n.clone().multiplyScalar(4)); U.no = .5; }
  }

  /* ---- on the ground ---- */
  function collide(vy) {
    const r = U.r; let ground = false, met = false, stood = false; const flo = W.ground(U.p.x, U.p.z), H = W.box, base = W.floor || W.ground;
    if (!W.pit.length) {} else if (flo < 0 && U.p.y < -.5) { const p = W.inPit(U.p.x, U.p.z); if (p) { U.p.x = clamp(U.p.x, p[0] - 17 + r, p[0] + 17 - r); U.p.z = clamp(U.p.z, p[1] - 22 + r, p[1] + 22 - r); } }
    else if (flo >= 0 && U.p.y < -.5) { const p = W.pit.reduce((a, b) => Math.hypot(U.p.x - a[0], U.p.z - a[1]) < Math.hypot(U.p.x - b[0], U.p.z - b[1]) ? a : b); U.p.x = clamp(U.p.x, p[0] - 17 + r, p[0] + 17 - r); U.p.z = clamp(U.p.z, p[1] - 22 + r, p[1] + 22 - r); }
    U.p.x = clamp(U.p.x, H.x0 + r, H.x1 - r); U.p.z = clamp(U.p.z, H.z0 + r, H.z1 - r);
    const f2 = base(U.p.x, U.p.z, U.p.y); if (U.p.y <= f2) { U.p.y = f2; ground = true; }
    const balls = [r, Math.max(r, U.h - r)], c = V(); const hit = (b, half, body) => { balls.forEach((y, i) => { c.set(U.p.x, U.p.y + y, U.p.z); if (c.distanceTo(b.position) > half.length() + r) return; const o = W.ballBox(c, r, b.position, b.quaternion, half); if (!o) return; if (o.n.y < -.25 && U.p.y <= W.ground(U.p.x, U.p.z) + .5) { const l = Math.hypot(o.n.x, o.n.z); if (l > .05) o.n.set(o.n.x / l, 0, o.n.z / l); else { const s = Math.atan2(U.p.x - b.position.x, U.p.z - b.position.z); o.n.set(Math.sin(s), 0, Math.cos(s)); } o.d = Math.min(o.d, .6); } if (o.n.y > .55 && i === 0) { U.p.y += o.d / o.n.y; ground = true; } else { U.p.addScaledVector(o.n, o.d); if (o.n.y < -.4 && U.v.y > 0) U.v.y = 0; }
      if (body) { const rel = body.velocity.x * o.n.x + body.velocity.y * o.n.y + body.velocity.z * o.n.z; if (rel > 9 && body.mass > 50) { if (U.hurt(clamp(rel * 1.1, 8, 40), 'debris')) { U.v.set(o.n.x * 16, 12, o.n.z * 16); U.mode = 'air'; ground = false; } } } }); };
    for (const o of W.solids) hit(o.body, o.half); for (const o of W.bodies) hit(o.body, o.half, o.body.type === C.Body.DYNAMIC && !o.fixed ? o.body : null);
    if (Giant.mode !== 'off') for (const k of Giant.kin()) if (Giant.solidFor.test(k.j.name) || Giant.mode === Giant.finalMode || Giant.top > .3) { const x = U.p.x, z = U.p.z; const y = U.p.y; hit(k.b, k.h); if (Giant.perch && U.p.y > y + .001) stood = true; if (Math.abs(U.p.x - x) + Math.abs(U.p.z - z) > .001) met = true; } U.touch = met ? (U.touch || 0) + 1 / 60 : 0;
    { const f = base(U.p.x, U.p.z, U.p.y); if (U.p.y < f && U.p.y > f - 30) { U.p.y = f; ground = true; } }
    if (ground && U.v.y <= .1) { if (U.mode === 'air') { U.mode = 'ground'; if (vy < -9) { W.dust(U.p, .25 + Math.min(.5, -vy / 60)); W.sound('step', U.p, 1.4); } if (vy < -36 && !U.dead) { U.stat.falls++; U.hurt(clamp((-vy - 36) * 1.1, 4, 25), 'fall'); } } U.v.y = 0; U.air = 0; } else if (U.mode === 'ground' && !ground) { U.mode = 'air'; U.air = 0; }
    if (stood && U.no <= 0 && U.dash <= 0 && !U.dead && U.downT <= 0) seek(V(0, -1, 0), 2); // it lands on a limb and holds on
  }

  /* ---- slam and gun ---- */
  U.near = () => { const o = U.mode === 'on' ? U.surf || U.p : U.mid(); let best = null, bd = 6.5 + U.h * .5; for (const t of Giant.targets || []) { if (t.hp <= 0 || t.shut || !Giant.alive(t.j)) continue; if (t.part === 'heart' && !U.inside) continue; const b = Giant.world(t), d = b.distanceTo(o) - (t.wide ? t.wide : t.part === 'hatch' ? 9 : t.part === 'heart' ? 5 : 0); if (d < bd) { bd = d; best = t; } } return best; };
  function strike() {
    if (Giant.use && Giant.use(U.mid())) { U.heat = Math.max(0, U.heat - 12); return; } const t = U.near(); if (t) { U.heat = Math.max(0, U.heat - 40); U.stat.slams++; W.steam(U.p, 5, .6); U.hook('struck', t, Giant.strike(t, U.k.slam)); if (t.part === 'weak') U.heat = 0; return; }
    const f = V(Math.sin(U.yaw), 0, Math.cos(U.yaw)), o = U.mid().addScaledVector(f, U.h * .4); W.sound('clang', o, .5); let hit = false;
    for (const r of W.bodies) { const b = r.body, k = W.ballBox(o, U.h * .5, b.position, b.quaternion, r.half); if (!k) continue; hit = true; if (r.tank) { r.hp -= 30; W.sparks(o, 14); if (r.hp <= 0) W.burst(r, f); } else { b.wakeUp(); const s = Math.min(16, 4500 / r.mass); b.velocity.x += f.x * s; b.velocity.z += f.z * s; b.velocity.y += s * .4; b.angularVelocity.x += f.z * s * .05; b.angularVelocity.z -= f.x * s * .05; } } if (hit) { W.quake(o, .4); U.heat = Math.max(0, U.heat - 12); }
  }
  function muzzle() { const j = rig.named.foreR || rig.named.armR; if (!j) return U.mid(); const p = V(); j.g.getWorldPosition(p); return p; }
  function fire(aim) { U.gun = .13; warm(1.15); const o = muzzle(), d = aim.clone().sub(o); d.normalize(); d.x += rnd(-.012, .012); d.y += rnd(-.012, .012); d.z += rnd(-.012, .012); d.normalize(); const mesh = pool.pop() || new T.Mesh(bolt, boltM); mesh.material = boltM; mesh.geometry = bolt; mesh.scale.setScalar(.34 + U.h * .012); mesh.position.copy(o); mesh.quaternion.setFromUnitVectors(V(0, 0, 1), d); W.scene.add(mesh); shots.push({ mesh, p: o.clone(), v: d.multiplyScalar(170), l: 1.4, mine: true }); W.sound('shot', o, .8); U.kick = 1; if (U.mode !== 'on' && !U.moveKey) U.yaw += wrap(Math.atan2(d.x, d.z) - U.yaw) * .5; }
  U.tracer = (p, v) => { const mesh = pool.pop() || new T.Mesh(bolt, foeM); mesh.geometry = bolt; mesh.material = foeM; mesh.scale.setScalar(.6); mesh.position.copy(p); mesh.quaternion.setFromUnitVectors(V(0, 0, 1), v.clone().normalize()); W.scene.add(mesh); shots.push({ mesh, p: p.clone(), v, l: 2.2, foe: true }); };
  const inkM = new T.MeshStandardMaterial({ color: '#0d1116', roughness: .25, flatShading: true }); U.bomb = (p, v, ink) => { const mesh = new T.Mesh(rock, ink ? inkM : foeM); mesh.position.copy(p); W.scene.add(mesh); shots.push({ mesh, p: p.clone(), v, l: 9, bomb: true, ink }); };
  const gone = (s, i) => { W.scene.remove(s.mesh); if (s.mine || s.foe) pool.push(s.mesh); shots.splice(i, 1); };
  function fly(dt) {
    for (let i = shots.length; i--;) { const s = shots[i], o = s.p.clone(); s.l -= dt; if (s.bomb) s.v.y -= G * dt; s.p.addScaledVector(s.v, dt); s.mesh.position.copy(s.p); const L = s.p.distanceTo(o), d = s.v.clone().normalize();
      if (s.mine) { ray.set(o, d); ray.near = 0; ray.far = L; const r = Giant.mode === 'off' ? null : Giant.shot(ray, .5, U.k.shot); if (r) { W.sparks(r.p || s.p, r.vent ? 5 : 2, r.vent ? .9 : .5); U.hook('hit', r); gone(s, i); continue; }
        const b = W.bodies.find(b => W.ballBox(s.p, 1.5, b.body.position, b.body.quaternion, b.half)); if (b) { W.sparks(s.p, 3, .5); if (b.tank && !b.dead) { b.hp -= 4; if (b.hp <= 0) W.burst(b, d); } gone(s, i); continue; } }
      else if (s.foe) { if (s.p.distanceTo(U.mid()) < 1.4 + U.h * .3) { U.hurt(7, 'gun'); W.sparks(s.p, 6, .7); gone(s, i); continue; } if (s.p.y < W.ground(s.p.x, s.p.z) + .3) { W.sparks(s.p.setY(W.ground(s.p.x, s.p.z) + .4), 4, .7, .5); gone(s, i); continue; } }
      else { s.mesh.rotation.x += dt * 4; if (Math.random() < dt * 30) W.puff({ p: s.p.clone(), v: V(0, 1, 0), s: 1.1, l: .8, c: s.ink ? '#11161b' : '#5b5552', grow: 1.4 }); if (s.p.distanceTo(U.mid()) < 3 + U.h * .4 || s.p.y < W.ground(s.p.x, s.p.z) + .5 || W.bodies.some(b => W.ballBox(s.p, 2, b.body.position, b.body.quaternion, b.half))) { const dd = s.p.distanceTo(U.mid()); if (s.ink) { for (let i = 0; i < 26; i++) W.puff({ p: s.p.clone().add(V(rnd(-3, 3), rnd(0, 3), rnd(-3, 3))), v: V(rnd(-9, 9), rnd(1, 8), rnd(-9, 9)), s: rnd(1.4, 3), l: rnd(1.6, 3.4), c: Math.random() < .5 ? '#11161b' : '#1d262c', drag: 1.6, grow: 1 }); if (dd < 11) { U.hurt(9, 'ink'); warm(22); U.hook('ink'); } W.sound('splash', s.p, .8); gone(s, i); continue; } if (dd < 12) { U.hurt(18 * (1 - dd / 16), 'bomb'); if (U.mode === 'on') warm(14); } W.thud(s.p, .6, true); W.sparks(s.p, 30, 1.5, .4); W.push(s.p, 16, 8, .6); gone(s, i); continue; } }
      if (s.l <= 0 || s.p.y < W.ground(s.p.x, s.p.z) - 1) gone(s, i); }
  }

  /* ---- the way it moves its limbs ---- */
  function pose(dt, I) {
    const on = U.mode === 'on', flat = on && U.flat, wall = on && !flat, J = rig.named, near = k => Math.min(1, dt * k), want = U.driving || U.dash > 0 ? 1 : 0; alt += clamp(want - alt, -dt * 2.6, dt * 4); const altK = ease(alt), limp = U.downT > 0 ? 1 : 0; U.slump = (U.slump || 0) + (limp - (U.slump || 0)) * near(7);
    rig.update({ t: altK, heat: U.heat / 100, slump: U.slump, time: W.time }); const legs = 1 - altK, v = Math.hypot(U.v.x, U.v.z), run = !on && U.mode === 'ground' ? clamp(v / U.run, 0, 1.2) : flat && U.moving ? 1 : 0; if (!on) walk += dt * v * .62 * 9 / U.h; const w = on ? phase * 1.2 : walk, rx = (n, a, k = 1) => J[n] && J[n].g.quaternion.multiply(q1.setFromEuler(e0.set(a * k, 0, 0)));
    U.air2 = (U.air2 || 0) + ((U.mode === 'air' ? 1 : 0) - (U.air2 || 0)) * near(9); U.wallK = (U.wallK || 0) + ((wall ? 1 : 0) - (U.wallK || 0)) * near(10); U.kick = Math.max(0, (U.kick || 0) - dt * 9); const wk = U.wallK * (1 - U.slump), a2 = U.air2 * (1 - wk), sl = U.slam > 0 ? Math.sin((1 - U.slam / .32) * Math.PI) : 0;
    for (const [S, o] of [['L', 0], ['R', Math.PI]]) {
      const s = Math.sin(w + o), c = Math.max(0, Math.cos(w + o)); rx('thigh' + S, (-s * .55 - c * .3) * run * legs - a2 * (S === 'L' ? .75 : .1) - wk * (.75 + s * .35)); rx('shin' + S, c * .95 * run * legs + a2 * (S === 'L' ? 1.1 : .5) + wk * (1.05 - s * .3)); rx('foot' + S, -c * .3 * run * legs + wk * .3);
      rx('arm' + S, s * .35 * run * legs + a2 * -.5 - wk * (2.35 - s * .4) - (S === 'R' && !on ? U.gun > 0 ? 1.1 : 0 : 0) - sl * 1.7 * (1 - wk) + sl * 1.1 * wk); rx('fore' + S, -wk * (.45 + s * .4) - sl * .4);
    }
    rx('torso', run * .12 * legs + sl * .35 + U.slump * .2);
    const off = V(); if (wall) { basisWall(U.n); grp.quaternion.slerp(q0, near(14)); off.set(0, -U.h * .52, 0).applyQuaternion(grp.quaternion); grp.position.copy(U.p).add(off); }
    else { q0.setFromEuler(e0.set(0, U.yaw, 0)); if (limp && !on) q0.multiply(q1.setFromEuler(e0.set(.25, 0, .12))); grp.quaternion.slerp(q0, near(14)); grp.position.copy(U.p); if (on) grp.position.y -= U.h * .5; }
    grp.updateMatrixWorld(true);
  }
  function basisWall(n) { const z = n.clone().negate(), y = UP.clone().addScaledVector(n, -n.y).normalize(), x = V().crossVectors(y, z); q0.setFromRotationMatrix(m0.makeBasis(x, y, z)); }
  U.hook = () => 0;
  return U;
})();

/* Giant Hunts: Keel, 130 m, an aircraft carrier that stands up. It walks on the sea bed. The sea carries its heat away,
   so it has to be shut in a dry dock and drained before it can freeze. Its jets are real things you can hold on to. */
const Keel = (() => {
  const W = World, A = { id: 'keel', name: 'Keel', arena: 'docks', about: '130 m aircraft carrier', reach: 41, solidFor: /foot|shin|thigh|fore|hand/, tieable: /idle|walk|broad|knee|launch/, finalMode: 'ship', PARTS: [['tower', 'Control tower'], ['pads', 'Jet pads'], ['doors', 'Chest doors']], playerAt: [0, 0, 74],
    WAY: { broad: 'It froze with its fists on the quay. Climb an arm', back: 'It froze with its back to you. The jet pads are on it', knee: 'It froze with one foot on the quay. Climb that leg' },
    TEXT: { start: 'The sea keeps it cool. Get it into a dry dock, then slam the gate switch', warn: { broad: 'Its guns are coming up. Get behind something', launch: 'It is launching jets. Jump on one, or shoot it down', knee: 'It is putting a foot on the quay. Jump as it lands', wave: 'A wave is coming. Get on top of something, or jump over it' }, broken: { tower: 'Tower down. Its guns miss more now', pads: 'Pads gone. No more jets', doors: 'Doors off. Its reactor is open now' }, fold: 'It is going back to sea. Get ready to board', last: 'It is a ship now. Cable to the deck before it runs', climbLast: 'Break both engine covers on the deck', big: 'Ship', heart: 'The reactor is going up. Get off', hatch: ['One engine wrecked. Break the other', 'It cannot steer. Hold on'] }, top: 0, fold: 0, mode: 'off', heat: 0, anger: 0, parts: {}, freeze: 0, legs: 1 };
  const L1 = 27.4, L2 = 28.2, SOLE = 6, U1 = 19.5, U2 = 19.5, BED = W.BED, TALL = BED + 63, FREEZE = A.FREEZE = 45, SIDE = 15, DZ = 58;
  const { spring, S, reach, fwd } = Rig; Rig.give(A); const q0 = new T.Quaternion(), q1 = new T.Quaternion(), e0 = new T.Euler(), wreck = A.wreck = new Mechs.Debris(W.scene, 26);
  let m, J, idle = 0, done = 0, shots = 0, jets = [];
  A.throwDir = () => V(0, 0, 1);

  A.spawn = () => {
    m = A.build('keel', ['footL', 'footR', 'shinL', 'shinR', 'thighL', 'thighR', 'pelvis', 'torso', 'armL', 'armR', 'foreL', 'foreR', 'handL', 'handR', 'bow', 'deck1', 'deck-1', 'deckw1', 'deckw-1', 'hull1', 'hull-1']); J = m.named; for (const g of m.parked) g.traverse(o => { o.castShadow = false; }); for (const j of jets) W.toss(j.g); jets = [];
    Object.assign(A, { mode: 'idle', t: 3, heat: 10, anger: 0, freeze: 0, pose: '', x: S(0), z: S(-66), y: S(TALL), yaw: S(0), lean: S(0), roll: S(0), twist: S(0), swing: S(0), wR: 0, wL: 0, fold: 0, legs: 1, open: S(0), shake: 0, shakeT: 4, clock: 0, dead: false, pending: false, bombs: 2, crumble: 0, warned: false, top: 0, dock: null, n: 0, stay: 0, last: '', side: 'L', engines: 0, ship: null, boiling: 0, crouch: TALL, leanTo: 0, twistTo: 0, openTo: 0, kicking: null, stomper: null, wetT: 0 });
    A.handR = V(-34, 20, -40); A.handL = V(34, 20, -40); A.off = V(); A.foot = { L: { p: V(SIDE, BED + SOLE, -66), yaw: 0, t: 1, s: 1 }, R: { p: V(-SIDE, BED + SOLE, -66), yaw: 0, t: 1, s: -1 } };
    A.parts = { tower: 0, pads: 0, doors: 0 }; A.targets = [{ id: 'island', part: 'tower', j: J.island, at: V(0, 6, 0), hp: 3 }, ...[0, 1, 2, 3].map(i => ({ id: 'pad' + i, part: 'pads', j: J['pad' + i], at: V(0, 0, -2), hp: 1 })), ...[1, -1].map(s => ({ id: 'bay' + s, part: 'doors', j: J['bay' + s], at: V(s * -5, 0, 1), hp: 2 }))];
    A.steamAt = [['torso', 0, 0, 1, -8], ['thighL', .3, 0, 1], ['thighR', -.3, 0, 1], ['foreL', .3, .1, 1], ['armR', -1, .2, .2], ['armL', 1, .2, .2]];
    A.vents = [{ j: J.torso, at: V(13.6, 17, 11), id: 'ventL' }, { j: J.torso, at: V(-13.6, 17, 11), id: 'ventR' }, { j: J.torso, at: V(0, 20.5, 13.5), id: 'furnace' }, { j: J.shinL, at: V(7, -10, 0), id: 'legL' }, { j: J.shinR, at: V(-7, -10, 0), id: 'legR' }];
    place(.001); for (const k of A.kin()) k.first = true;
  };
  const local = (x, z) => V(A.x.x + Math.cos(A.yaw.x) * x + Math.sin(A.yaw.x) * z, 0, A.z.x - Math.sin(A.yaw.x) * x + Math.cos(A.yaw.x) * z), slow = () => 1 - A.anger * .09, chest = () => V(A.x.x, 45, A.z.x), dockOf = () => A.z.x > -30 ? W.docks.find(d => Math.abs(A.x.x - d.x) < 26) : null, wet = () => { const d = dockOf(); return !d || d.level > BED + 8; };
  A.pos = () => A.ship ? V(A.x.x, 0, A.z.x).addScaledVector(fwd(A.yaw.x), 18) : V(A.x.x, 0, A.z.x); A.isDone = () => A.parts.tower && A.parts.pads && A.parts.doors; A.openNow = () => A.parts.doors || A.open.x > .5;

  /* ---- feet, on the sea bed ---- */
  function lift(f, to, yaw, dur, high) { f.from = f.p.clone(); f.to = V(to.x, (to.y || BED) + SOLE, to.z); if (f.to.z > -34) { const d = W.docks.reduce((a, b) => Math.abs(b.x - f.to.x) < Math.abs(a.x - f.to.x) ? b : a); f.to.x = clamp(f.to.x, d.x - 20, d.x + 20); if (!to.y) f.to.z = Math.min(f.to.z, 74); } f.to.z = Math.max(f.to.z, -150); f.y0 = f.yaw; f.y1 = yaw; f.t = 0; f.dur = dur; f.high = high; f.up = !!to.y; }
  const down = () => A.foot.L.t >= 1 && A.foot.R.t >= 1;
  function walkFeet(dt) {
    for (const f of [A.foot.L, A.foot.R]) if (f.t < 1) {
      f.t = Math.min(1, f.t + dt / f.dur); const u = f.t, e = ease(u); f.p.x = mix(f.from.x, f.to.x, e); f.p.z = mix(f.from.z, f.to.z, e); f.yaw = f.y0 + wrap(f.y1 - f.y0) * e; f.p.y = mix(f.from.y, f.to.y, ease(u * 1.25)) + Math.sin(Math.PI * Math.pow(u, .85)) * f.high;
      if (wet() && Math.random() < dt * 22) W.foam(V(f.p.x + rnd(-8, 8), W.level(f.p.x, f.p.z), f.p.z + rnd(-9, 9)), 1.7);
      if (f.t >= 1) { f.p.copy(f.to); A.y.v -= f.up ? 5 : 3; const p = V(f.p.x, f.p.y - SOLE, f.p.z + 3); W.quake(V(p.x, 0, p.z), f.up ? 1.5 : .7); if (f.up) { W.thud(V(p.x, 1, p.z), 1.4); W.push(p, 46, 10, 1); } else if (W.wet(V(p.x, -20, p.z))) { W.splash(V(p.x, 0, p.z), 1); W.sound('boom', p, .8); } else { W.thud(p, .8); W.push(p, 26, 4, 1); } A.hook('step', p, f.up, f); }
    }
  }
  function stride(goal, face, keep) { // one step. keep: it goes backwards or sideways without turning
    const c = A.pos(), to = goal.clone().sub(c); to.y = 0; const d = to.length(), go = Math.min(d, 25); if (d > .1) to.multiplyScalar(go / d); const turn = clamp(wrap(face - A.yaw.x), -.8, .8), y = A.yaw.x + turn; if (Math.abs(turn) > .4) to.multiplyScalar(.35); const n = c.add(to), f = A.foot[A.side], r = V(Math.cos(y), 0, -Math.sin(y)).multiplyScalar(f.s * SIDE); A.side = A.side === 'L' ? 'R' : 'L'; lift(f, n.add(r).addScaledVector(to, .35), y, (wet() ? 1.8 : 1.6) * slow(), 9);
  }
  // walks to a place by way of open water. True once it is there
  function walkTo(x, z, face, near = 6) {
    if (!down()) return false; const c = A.pos(), inD = c.z > -34, sameLane = Math.abs(c.x - x) < 9; let g = V(x, 0, z), f = face;
    if (inD && !(sameLane && z > -34)) { const d = dockOf(); g = V(d ? d.x : c.x, 0, sameLane ? z : -62); f = sameLane && z < -34 ? Math.PI : Math.PI; } else if (!inD && z > -34 && !sameLane) { g = V(x, 0, -62); f = 0; }
    if (Math.hypot(g.x - c.x, g.z - c.z) < near && Math.abs(wrap(face - A.yaw.x)) < .15 && g.x === x && g.z === z) return true; stride(g, Math.hypot(g.x - c.x, g.z - c.z) < near ? face : f); return false;
  }

  /* ---- what it decides to do ---- */
  const set = (mode, t) => { A.mode = mode; A.t = t; A.clock = 0; done = 0; shots = 0; }, boil = n => { if (!A.freeze && A.mode !== 'off') A.heat = Math.min(wet() ? 82 : 100, A.heat + n); };
  function choose(P) {
    const d = dockOf(), out = jets.filter(j => !j.off && j.st !== 'home').length; if (A.hook('riding') && !jets.some(j => Player.at && Player.at.j === j)) return set('idle', 1);
    if (!d) { // at sea: an attack or two, then it wades in to get you
      if (++A.n > (A.anger ? 1 : 2)) { const best = W.docks.filter(q => q.state === 'open' && q.level > W.SEA - 1).sort((a, b) => Math.abs(a.x - P.x) - Math.abs(b.x - P.x))[0]; if (best) { A.dock = best; A.n = 0; A.hook('enter'); return set('enter', 40); } }
      const o = ['wave', 'broad'].concat(!A.parts.pads && !out && ready().length ? ['launch'] : []).filter(k => k !== A.last); return start(o[Math.random() * o.length | 0], P);
    }
    if (A.stay > (d.state === 'open' ? 46 : 95) || d.state === 'fall' || d.state === 'broken') { A.leaving = d; return set('leave', 60); }
    const o = ['broad', 'knee', 'broad'].concat(!A.parts.pads && out < 1 && ready().length ? ['launch', 'launch'] : []).filter(k => k !== A.last); start(o[Math.random() * o.length | 0], P);
  }
  function start(k, P) { A.last = k; A.aim = P.clone(); A.hook('warn', k); W.sound('groan', chest(), 1); set(k, { broad: 7.4, wave: 5.6, launch: 20, knee: 5.2 }[k]); }
  A.start = start; const ready = () => [0, 1, 2, 3].filter(i => A.alive(J['pad' + i]) && m.parked[i].visible);

  function think(dt, P) {
    const s = slow(), d = dockOf(), c = A.pos(), dx = P.x - c.x, dz = P.z - c.z, face = clamp(wrap(Math.atan2(dx, dz) - A.yaw.x), -.6, .6); A.clock += dt; A.t -= dt; const k = A.clock / s; let wr = 0, wl = 0, rate = 3; A.crouch = TALL; A.leanTo = .04; A.twistTo = 0; A.openTo = 0; A.off.set(0, 0, 0); if (d) A.stay += dt; else A.stay = 0;
    if (A.mode === 'idle') { A.twistTo = face * .5; if (A.t <= 0 && down()) choose(P); }
    else if (A.mode === 'walk') { if (down()) { if (!done) { done = 1; const g = d ? V(d.x, 0, clamp(P.z - 30, 20, DZ)) : V(clamp(P.x, -70, 70), 0, -62); stride(g, 0); boil(1); } else set('idle', .4); } }
    else if (A.mode === 'enter') { A.leanTo = .1; if (A.dock.state !== 'open' && c.z < -34) { set('idle', .5); A.dock = null; } else if (walkTo(A.dock.x, DZ, 0) || A.t < 0) { A.hook('inside', A.dock); set('idle', 1); } }
    else if (A.mode === 'leave') { const g = A.leaving; A.leanTo = .08; // turns round, kicks the gate down if it is shut, and wades out
      if (g.gate > .02 && g.state !== 'fall' && c.z > -34) { if (down()) { if (A.kicking) { A.kicking = null; W.kick(g); W.thud(V(g.x, -8, -18), 1.5); W.sound('clang', V(g.x, 0, -18), 1.6); A.hook('kick'); W.quake(V(g.x, 0, 0), 1.2); lift(A.stomper, local(A.stomper.s * SIDE, -8), A.yaw.x, 1.5, 6); } else if (walkTo(g.x, 16, Math.PI)) { const f = A.stomper = A.foot[A.side]; A.kicking = f; lift(f, V(f.p.x, BED + 18, -10), Math.PI, 1.3, 9); } } }
      else if (down()) { if (g.state === 'fall') A.t = Math.max(A.t, 10); else if (walkTo(A.goal ? A.goal.x : clamp(g.x, -60, 60), -64, 0) || A.t < 0) { A.leaving = null; A.n = 0; set('idle', 1); } } }
    else if (A.mode === 'broad') { // in the dock it leans both fists on the quays, at sea it stands and holds its arms out
      A.openTo = k > 1.2 && A.t > 1.2 ? 1 : 0; wr = wl = A.t > 1 ? 1 : 0; rate = 2.6; const f = fwd(A.yaw.x);
      if (d) { A.crouch = BED + 46; A.leanTo = .5; A.off.set(0, 0, 0); for (const [h, q] of [[A.handL, 1], [A.handR, -1]]) h.lerp(local(q * 39.5, 33).setY(9), Math.min(1, dt * 3)); if (k > 1.5 && done < 1) { done = 1; for (const q of [1, -1]) { const p = local(q * 40, 34); W.thud(p.setY(1), .9); W.push(p, 22, 6, 1); } } }
      else { A.twistTo = face * .9; A.leanTo = -.03; const aim = V(P.x - c.x, 0, P.z - c.z).normalize(); for (const [h, q] of [[A.handL, 1], [A.handR, -1]]) h.lerp(c.clone().addScaledVector(aim, 34).add(V(Math.cos(A.yaw.x) * q * 24, 47, -Math.sin(A.yaw.x) * q * 24)), Math.min(1, dt * 3)); }
      if (k > 1.9 && A.t > 1.2 && k > 1.9 + shots * .42) { shots++; const n = shots % 2 ? 'L' : 'R'; if (A.alive(J['fore' + n])) { const p = J['fore' + n].g.localToWorld(V(0, -12, 8)), miss = A.parts.tower ? 15 : 6, to = P.clone().add(V(rnd(-miss, miss), -P.y + W.ground(P.x, P.z), rnd(-miss, miss))), far = p.distanceTo(to), t = clamp(far / 70, .7, 2.2); A.hook('bomb', p, V((to.x - p.x) / t, (to.y - p.y) / t + G * t / 2, (to.z - p.z) / t)); W.sound('boom', p, .7); W.sparks(p, 12, 1.4); W.steam(p, 3, .9); A.lean.v -= .12; boil(.8); } }
      if (A.t <= 0) set('idle', .9 * s); }
    else if (A.mode === 'wave') { wr = A.t > 1.4 ? 1 : 0; rate = 2.4; A.twistTo = k < 1.7 ? -.7 : .8; A.leanTo = k < 1.7 ? .1 : .42; A.crouch = k < 1.7 ? TALL : TALL - 14; const a = mix(-1.5, 1.1, ease((k - 1.5) / 1)); A.handR.lerp(local(Math.sin(a) * 36, Math.cos(a) * 30).setY(k > 1.4 && k < 2.8 ? -4 : 30), Math.min(1, dt * 6)); if (k > 1.6 && k < 2.6) for (let i = 0; i < 2; i++) W.foam(A.handR.clone().setY(-4).add(V(rnd(-8, 8), 0, rnd(-4, 8))), 2.4); if (k > 2 && !done) { done = 1; W.wave(); } if (A.t <= 0) set('idle', .9 * s); }
    else if (A.mode === 'launch') { // turns its back to you, and the catapults throw the jets up off its coat
      A.leanTo = .1; if (!done) { if (Math.abs(wrap(A.yaw.x - Math.PI)) < .2 && down()) { done = 1; A.clock = 0; A.t = 5.4; } else if (down()) stride(d ? V(d.x, 0, DZ) : c.clone(), Math.PI); if (A.t < 0) set('idle', 1); }
      else { A.leanTo = .22; if (done < 3 && k > .8 + (done - 1) * 1.3) { done++; const r = ready(); if (r.length) launch(r[Math.random() * r.length | 0]); } if (A.t <= 0) { if (Math.abs(wrap(A.yaw.x)) < .2) set('idle', .4); else if (down()) stride(d ? V(d.x, 0, DZ) : c.clone(), 0); } } }
    else if (A.mode === 'knee') { // one foot up on the quay at the end of the dock
      if (!d) return set('idle', .2); if (!done) { if (down()) { if (walkTo(d.x, 70, 0, 7) || A.t < 0) { done = 1; A.t = 5.2; A.clock = 0; const f = A.stomper = A.foot[P.x > d.x ? 'L' : 'R']; A.side = f.s > 0 ? 'R' : 'L'; lift(f, V(d.x + f.s * 15, .01, 121), 0, 2.2 * s, 9); } } else if (A.t < 1) A.t = 1; }
      else { A.leanTo = .3; A.crouch = TALL - 13; A.off.set(0, 0, 4); if (A.stomper.t >= 1 && done < 2) { done = 2; boil(9); } if (A.t <= 0) { const f = A.stomper; lift(f, V(d.x + f.s * SIDE, 0, 62), 0, 1.8, 9); A.stomper = null; set('idle', 2.4); } } }
    else if (A.mode === 'slump') { A.crouch = BED + 44; A.leanTo = .55; wr = wl = 1; for (const [h, q] of [[A.handL, 1], [A.handR, -1]]) h.lerp(local(q * 39.5, 33).setY(9), Math.min(1, dt * 4)); if (A.t <= 0) set('idle', 1); }
    if (A.hook('riding') && Player.at && !Player.at.j.jet && !/broad|knee|launch/.test(A.mode)) { A.shakeT -= dt; if (A.shakeT < 0) { if (A.shakeT < -2.4) A.shakeT = rnd(3, 4.6) * s; else if (!A.warned) { A.warned = true; W.sound('roar', chest(), 1); A.hook('shake'); } } else A.warned = false; } else A.shakeT = Math.max(A.shakeT, 1.6);
    A.shake += ((A.shakeT < 0 ? 1 + A.anger * .12 : 0) - A.shake) * Math.min(1, dt * 5); A.wR += (wr - A.wR) * Math.min(1, dt * rate); A.wL += (wl - A.wL) * Math.min(1, dt * rate);
    const w = wet(); A.heat = clamp(A.heat - dt * (w ? 2.6 + A.heat * .05 : .7), 0, 100); if (w && A.heat > 74) { A.wetT -= dt; if (A.wetT < 0) { A.wetT = 14; A.hook(d ? 'needGate' : 'needDock'); } } if (w && A.heat > 40 && Math.random() < dt * A.heat * .12) W.steam(V(c.x + rnd(-24, 24), -4, c.z + rnd(-14, 14)), 1, 1.4);
  }
  // both legs tied: it falls forward and catches itself on the quay
  A.trip = () => { if (!dockOf() || !down() && A.foot.L.up) return false; for (const f of [A.foot.L, A.foot.R]) if (f.t < 1) { f.t = 1; f.p.y = BED + SOLE; } set('slump', 3); A.lean.v += .9; boil(35); W.sound('roar', chest(), 1.5); W.quake(A.pos(), 1.4); A.hook('stumble'); return true; };

  /* ---- the switch beside each gate ---- */
  A.use = p => { for (const d of W.docks) if (d.at.distanceTo(p) < 8.5) { if (d.state === 'open') { if (dockOf() !== d) { A.hook('gate', 'empty'); return true; } W.pull(d); A.hook('gate', 'closing'); return true; } if (d.state === 'shut' && A.mode === 'frozen' && dockOf() === d && d.level < W.SEA - 6 && !d.flood && Fight.cracked <= 0) { d.flood = true; W.sound('splash', d.at, 1.6); A.hook('gate', 'flood'); A.crackIn = 1.4; return true; } A.hook('gate', d.state === 'broken' ? 'broken' : 'busy'); return true; } return false; };
  A.tips = () => A.ship ? [] : W.docks.filter(d => dockOf() === d && (d.state === 'open' || d.state === 'shut' && A.mode === 'frozen' && !d.flood && d.level < W.SEA - 6 && Fight.cracked <= 0)).map(d => ({ p: d.at.clone().setY(9) }));
  W.onGate = (k, d) => A.hook('gate', k, d);

  /* ---- the jets. Each one is a body with its own speed, and it can carry you ---- */
  const v0 = V(), v1 = V();
  function launch(i) {
    const from = m.parked[i], g = new T.Group(), j = { name: 'jet' + i, jet: true, i, g, hp: 7, st: 'up', t: 0, v: V(), gun: 0, runs: 0, parent: null, off: false, plates: [], box: { c: V(), h: V(5, 2, 6) } }; from.updateWorldMatrix(true, false); from.matrixWorld.decompose(g.position, g.quaternion, g.scale); for (const c of from.children) { const q = new T.Mesh(c.geometry, c.material); q.castShadow = true; q.part = { j }; g.add(q); } W.scene.add(g); g.updateMatrixWorld(true); from.visible = false; jets.push(j); j.ms = g.children.slice(); A.meshes.push(...j.ms); A.stale(); j.p = g.position.clone(); const up = V(0, 0, 1).transformDirection(g.matrixWorld); j.v.copy(up).multiplyScalar(16).add(V(A.x.v, 0, A.z.v)); W.sound('jet', j.p, 1.8); W.steam(j.p, 8, 1); A.hook('jet');
  }
  const homeOf = j => { const pad = m.parked[j.i]; pad.updateWorldMatrix(true, false); return pad; }, tm = new T.Matrix4(), tq = new T.Quaternion(), X = V(), Y = V(), Z = V();
  function dropJet(j) { const k = jets.indexOf(j); if (k >= 0) jets.splice(k, 1); A.meshes = A.meshes.filter(o => !j.ms.includes(o)); A.stale(); j.off = true; }
  A.wreckJet = j => { W.sparks(j.p, 50, 1.8); W.sound('crash', j.p, 1); W.quake(j.p, .8); for (const o of j.ms) o.part = {}; dropJet(j); const b = W.loose(j.g, new C.Box(new C.Vec3(4, 1.2, 6)), 14, { mask: 3, half: V(4, 1.2, 6) }); b.body.velocity.set(j.v.x, j.v.y, j.v.z); b.body.angularVelocity.set(rnd(-2, 2), rnd(-1, 1), rnd(-3, 3)); b.smoke = 5; A.hook('jetdown'); };
  function flyJets(dt, P) {
    for (const b of W.bodies) if (b.smoke > 0) { b.smoke -= dt; if (Math.random() < dt * 24) W.puff({ p: b.mesh.position.clone(), v: V(0, 3, 0), s: 1.2, l: 1.4, c: '#4b4f52', grow: 1.8 }); }
    for (const j of [...jets]) {
      j.t += dt; const ride = Player.mode === 'on' && Player.at && Player.at.j === j, padOK = A.alive(J['pad' + j.i]) && A.mode !== 'off' && !A.ship; if (ride && j.st !== 'back' && j.st !== 'land') { j.st = 'back'; j.t = 0; A.hook('ride'); }
      let to = null, speed = 38, acc = 26; const flat = v0.set(j.p.x - P.x, 0, j.p.z - P.z).length();
      if (j.st === 'up') { to = j.p.clone().addScaledVector(j.v, 1).setY(80); if (j.t > 1.3) { j.st = 'out'; j.t = 0; const a = rnd(0, 6.28); j.way = V(clamp(P.x + Math.sin(a) * 130, -170, 190), rnd(34, 46), clamp(P.z + Math.cos(a) * 130, -110, 150)); } }
      else if (j.st === 'out') { to = j.way; if (j.p.distanceTo(to) < 26 || j.t > 9) { j.st = 'run'; j.t = 0; j.aim = P.clone(); j.dir = V(P.x - j.p.x, 0, P.z - j.p.z).normalize(); } }
      else if (j.st === 'run') { // low over you, guns first
        speed = 31; if (j.t < 1.6) { j.aim.lerp(P, Math.min(1, dt * 2)); j.dir.set(j.aim.x - j.p.x, 0, j.aim.z - j.p.z).normalize(); } to = j.p.clone().addScaledVector(j.dir, 24); const past = v1.set(P.x - j.p.x, 0, P.z - j.p.z).dot(j.dir); to.y = Math.max(P.y - 2, W.ground(P.x, P.z)) + (flat < 70 ? 9.5 : 20); for (const o of W.bodies) if (o.mesh.position.distanceTo(j.p) < 20) to.y = Math.max(to.y, 17); j.gun -= dt; if (past > 26 && past < 95 && j.gun < 0) { j.gun = .2; const n = V(0, -.4, 6).applyMatrix4(j.g.matrixWorld), d = P.clone().add(V(rnd(-4, 4), rnd(-1, 2), rnd(-4, 4))).sub(n).normalize(); if (d.dot(j.dir) > .8) { Player.tracer(n, d.multiplyScalar(95)); W.sound('shot', n, .8); } }
        if (past < -45 || j.t > 9) { j.t = 0; if (++j.runs > 2 && padOK) j.st = 'back'; else { j.st = 'out'; const a = Math.atan2(j.dir.x, j.dir.z) + rnd(-.8, .8); j.way = V(clamp(j.p.x + Math.sin(a) * 90, -170, 190), rnd(32, 44), clamp(j.p.z + Math.cos(a) * 90, -120, 150)); } } }
      else if (j.st === 'back') { if (!padOK) { j.st = 'out'; j.t = 0; j.way = V(j.p.x + 40, 60, j.p.z - 60); continue; } const pad = homeOf(j), pp = V().setFromMatrixPosition(pad.matrixWorld), out = V(0, 1, 0).transformDirection(pad.matrixWorld), gate = pp.clone().addScaledVector(out, 34).add(V(0, -6, 0)), side = v1.copy(j.p).sub(pp).dot(out); if (side < 8 || j.p.distanceTo(gate) > 60) { to = gate.clone(); if (side < 8) to.addScaledVector(X.crossVectors(out, UP).normalize(), 52 * (Math.sign(v0.copy(j.p).sub(pp).dot(X)) || 1)).setY(Math.max(60, pp.y + 20)); } else to = gate; speed = clamp(j.p.distanceTo(to) * .55 + (side < 8 ? 16 : 0), 9, 38); acc = 24; if (j.p.distanceTo(gate) < 15) { j.st = 'land'; j.t = 0; j.p0 = j.p.clone(); j.q0 = j.g.quaternion.clone(); W.sound('jet', j.p, 1.2); } }
      if (j.st === 'land') { const pad = homeOf(j), k = ease(j.t / 3); j.p.lerpVectors(j.p0, v0.setFromMatrixPosition(pad.matrixWorld), k); pad.getWorldQuaternion(tq); j.g.quaternion.copy(j.q0).slerp(tq, ease(j.t / 2.2)); j.g.position.copy(j.p); if (Math.random() < dt * 14) W.puff({ p: j.p.clone(), v: V(rnd(-3, 3), -9, rnd(-3, 3)), s: .9, l: .6, c: '#cfd6d2', grow: 2 }); if (!padOK) { j.st = 'out'; j.t = 0; j.way = j.p.clone().add(V(0, 40, -80)); } else if (j.t >= 3.05 && !ride) { m.parked[j.i].visible = true; W.toss(j.g); dropJet(j); W.sound('clang', j.p, .7); } j.v.set(0, 0, 0); continue; }
      if (j.st === 'out' || j.st === 'run') { const c = A.pos(), ax = j.p.x + j.v.x * .9 - c.x, az = j.p.z + j.v.z * .9 - c.z, q = Math.hypot(ax, az) || 1; if (q < 46) to.copy(j.p).add(V(ax / q * 34 + j.v.x * .3, 6, az / q * 34 + j.v.z * .3)); } // it steers clear of Keel
      const want = to.sub(j.p); want.setLength(Math.min(speed, want.length() * 1.4 + 6)); const a = want.sub(j.v).multiplyScalar(1.8).clampLength(0, ride ? 20 : acc); j.v.addScaledVector(a, dt); j.p.addScaledVector(j.v, dt); const fl = W.ground(j.p.x, j.p.z) + 6; if (j.p.y < fl) { j.p.y = fl; j.v.y = Math.max(0, j.v.y); }
      Z.copy(j.v).normalize(); Y.set(0, 14, 0).add(a).normalize(); X.crossVectors(Y, Z).normalize(); Y.crossVectors(Z, X); tq.setFromRotationMatrix(tm.makeBasis(X, Y, Z)); j.g.quaternion.slerp(tq, Math.min(1, dt * 3.4)); j.g.position.copy(j.p); if (Math.random() < dt * 26) W.puff({ p: V(0, 0, -7).applyMatrix4(j.g.matrixWorld), v: j.v.clone().multiplyScalar(.2), s: .6, l: .35, c: '#ffb45a', hot: true }); if (Math.random() < dt * 3) W.sound('jet', j.p, .8);
      if (j.p.length() > 520) { W.toss(j.g); dropJet(j); } j.g.updateMatrixWorld(true);
    }
  }
  A.jets = () => jets; A.grabs = () => jets.map(j => ({ p: j.p.clone(), j }));

  /* ---- freezing ---- */
  function freeze(pose) { A.boiling = 0; A.freeze = FREEZE; A.pose = pose; A.heat = 100; A.pending = false; A.shake = 0; A.shakeT = 3; A.mode = 'frozen'; for (const f of [A.foot.L, A.foot.R]) if (f.t < 1) { f.t = 1; } W.sound('groan', chest(), 1.4); for (const v of A.vents) W.steam(A.world(v), 14, 1.5); W.sound('steam', chest(), 1.3); A.hook('freeze', pose); }
  function wake() { A.freeze = 0; A.heat = 30; A.pose = ''; A.warned = false; A.shakeT = -.01; W.sound('roar', chest(), 1.4); const f = [A.foot.L, A.foot.R].find(f => f.p.y > BED + 12); A.leaving = dockOf(); if (f) lift(f, V(A.x.x + f.s * SIDE, 0, 60), 0, 2, 9); A.stomper = null; A.stay = 99; set('idle', 2.6); A.hook('wake'); }

  /* ---- hits ---- */
  A.shot = (ray, power, k = 1) => {
    const j = ray.intersectObjects(jets.flatMap(j => j.ms), false)[0], h = m.shoot(ray, wreck, power), p = A.hitPoint(ray); if (j && (!p || j.distance <= p.distanceTo(ray.ray.origin) + .1)) { const q = j.object.part.j; q.hp--; if (q.hp <= 0) A.wreckJet(q); return { heat: 0, vent: 'jet', p: j.point }; }
    if (!h) return null; if (!p) return { heat: 0 }; let best = 0, id = ''; for (const v of A.vents) if (A.alive(v.j)) { const d = A.world(v).distanceTo(p); if (d < (v.id === 'furnace' ? 11 : 9)) { const o = v.id === 'furnace' ? A.openNow() ? 1.7 : .8 : 1; if (o > best) { best = o; id = v.id; } } }
    const n = (best || .25) * 1.3 * k; if (!/frozen|home|fold|ship/.test(A.mode)) boil(n); return { heat: n, vent: id, p };
  };
  A.strike = (t, power = 1) => {
    if (t.part === 'weak') { t.hp = 0; const p = A.world(t); W.sparks(p, 40, 1.6); W.sound('crash', p, 1); W.steam(p, 8, 1); if (A.mode === 'frozen') A.freeze = Math.min(FREEZE, A.freeze + 12); A.hook('weak'); return true; }
    t.hp -= power; const p = A.world(t); W.sparks(p, 34, 1.5); W.sound('clang', p, 1.2); W.sound('crash', p, .7); W.quake(p, .7); wreck.sparks(p, UP, 60, 20); for (let i = 0; i < 5; i++) wreck.shard(p, rnd(.8, 1.7), '#8d979b', V(rnd(-1, 1), .6, rnd(-1, 1)).normalize(), 24); if (t.hp > 0) return false; t.hp = 0; breakOff(t); if (t.part === 'pads' && (power > 1 || Fight.cracked > 0)) { const o = A.targets.find(o => o.part === 'pads' && o.hp > 0); if (o) { o.hp = 0; breakOff(o); } } return true;
  };
  function breakOff(t) {
    const out = fwd(A.yaw.x), side = V(Math.cos(A.yaw.x), 0, -Math.sin(A.yaw.x)); if (t.part === 'heart') { A.parts.heart = 1; A.hook('broken', 'heart'); return; }
    const dir = (t.part === 'tower' ? side.clone().negate().addScaledVector(out, .2) : t.part === 'pads' ? out.clone().negate() : t.part === 'hatch' ? UP.clone().addScaledVector(side, t.id === 'cover1' ? .5 : -.5) : out.clone().addScaledVector(side, t.id === 'bay1' ? .6 : -.6)).normalize(); const p = A.world(t);
    if (t.part === 'pads') m.parked[+t.id[3]].visible || (() => 0)(); A.loosen(t.j, { dir, tip: t.part === 'tower' ? .5 : 0, speed: { tower: 0, pads: 8, doors: 9, hatch: 13 }[t.part], mass: { tower: 420, pads: 40, doors: 150, hatch: 260 }[t.part], spin: t.part === 'hatch' ? .5 : 0 });
    const left = A.targets.filter(o => o.part === t.part && o.hp > 0).length; W.sound('groan', p, 1.3); if (t.part === 'hatch') { A.engines++; W.sound('boom', p, 1.3); W.sparks(p, 60, 2, .6); A.hook('piece', 'hatch', left); } else if (!left) { A.parts[t.part] = 1; A.anger++; A.hook('broken', t.part); } else A.hook('piece', t.part, left);
  }

  /* ---- the finale: out to sea, down into the ship, and a run for the gap in the harbour wall ---- */
  const SX = -62, SZ = -62; A.finale = () => { A.freeze = 0; A.pending = false; A.pose = ''; A.shake = 0; A.heat = 100; for (const f of [A.foot.L, A.foot.R]) if (f.p.y > BED + 12) lift(f, V(A.x.x + f.s * SIDE, 0, 60), A.yaw.x, 1.8, 9); A.mode = 'home'; A.t = 60; A.leaving = dockOf(); A.stomper = null; A.kicking = null; W.sound('roar', chest(), 1.6); };
  A.inside = P => { const t = A.targets.find(t => t.id === 'heart'); return !!(t && !t.shut && A.world(t).distanceTo(P.mid()) < 25); };
  function last(dt, P) {
    A.clock += dt; if (A.mode === 'home') { walkFeet(dt); A.t -= dt; A.wR += (0 - A.wR) * Math.min(1, dt * 3); A.wL += (0 - A.wL) * Math.min(1, dt * 3); A.twistTo = 0; A.off.set(0, 0, 0); A.crouch = TALL; A.leanTo = .1; A.openTo = 0; const g = dockOf();
      if (g && g.gate > .02 && g.state !== 'fall' && A.z.x > -34) { if (down()) { if (A.kicking) { A.kicking = null; W.kick(g); W.thud(V(g.x, -8, -18), 1.5); W.sound('clang', V(g.x, 0, -18), 1.6); lift(A.stomper, local(A.stomper.s * SIDE, -8), A.yaw.x, 1.5, 6); } else if (walkTo(g.x, 16, Math.PI)) { const f = A.stomper = A.foot[A.side]; A.kicking = f; lift(f, V(f.p.x, BED + 18, -10), Math.PI, 1.2, 9); } } }
      else if (g && g.state === 'fall') { } else if (walkTo(SX, SZ, Math.PI / 2, 9) || A.t < -30) { A.mode = 'fold'; A.legs = 1; W.splash(V(A.x.x, 0, A.z.x), 1.8); } return; }
    if (A.mode === 'fold') { A.legs = Math.max(0, A.legs - dt / 1.6); A.wR = Math.max(0, A.wR - dt); A.wL = Math.max(0, A.wL - dt); if (A.legs <= 0) { A.fold = Math.min(1, A.fold + dt / 6.5); if (Math.random() < dt * 9) W.foam(V(A.x.x + rnd(-50, 60), -4, A.z.x + rnd(-24, 24)), 2.4); if (Math.random() < dt * 4) { W.sound(Math.random() < .5 ? 'clang' : 'groan', V(A.x.x, 20, A.z.x), .8); W.quake(A.pos(), .4); } }
      if (A.fold >= 1) { A.mode = 'ship'; A.ship = { st: 'steam', t: 12, v: 0, roll: 0, sink: 0 }; W.splash(V(A.x.x + 40, 0, A.z.x), 1.8); W.splash(V(A.x.x - 30, 0, A.z.x), 1.5); W.sound('boom', A.pos(), 1.5); A.bombs = 4; A.targets = [1, -1].map(s => ({ id: 'cover' + s, part: 'hatch', j: J['deckw' + s], at: J['deckw' + s].box.c.clone(), hp: 3, wide: 8 })).concat([{ id: 'heart', part: 'heart', j: J.torso, at: V(0, 38, -7), hp: 4, shut: true, wide: 13 }]); A.vents = []; A.hook('foundry'); } return; }
    const s = A.ship; if (A.crumble) return; s.t -= dt; const dir = fwd(A.yaw.x), bow = V(A.x.x, 0, A.z.x).addScaledVector(dir, 90); let push = 0;
    if (s.st === 'steam') { if (s.t <= 0) { s.st = 'run'; A.hook('sail'); W.sound('groan', A.pos(), 1.5); } }
    else if (s.st === 'run') { push = s.v < 11 ? 1.5 : 0; if (bow.x > W.WALL - 6) { hit(.9); s.v = -3.5; s.st = 'back'; s.t = 9; A.hook('ram'); } }
    else if (s.st === 'back') { push = (-6 - s.v) * .5; if (s.t <= 0 && bow.x < W.WALL - 75 || bow.x < 60) s.st = A.engines > 1 ? 'wild' : 'run'; }
    else if (s.st === 'wild') { push = s.v < 17 ? 3 : 0; if (s.v > 4) A.yaw.x += clamp(Math.atan2(W.WALL - bow.x, -112 - bow.z) - A.yaw.x, -.05, .05) * dt * s.v / 9; if (bow.x > W.WALL - 3 || W.wallAt?.(bow)) crash(); }
    if (A.engines > 1 && (s.st === 'run' || s.st === 'steam')) { s.st = bow.x > W.WALL - 60 ? 'back' : 'wild'; s.t = 0; }
    if (s.st === 'aground') { s.v *= Math.exp(-dt * 4); s.sink = Math.min(1, s.sink + dt / 5); }
    s.v += push * dt; A.x.x += dir.x * s.v * dt; A.z.x += dir.z * s.v * dt; if (Math.abs(s.v) > 1) for (const q of [1, -1]) if (Math.random() < dt * Math.abs(s.v) * 3) W.foam(bow.clone().addScaledVector(V(dir.z, 0, -dir.x), q * rnd(6, 20)).addScaledVector(dir, -rnd(0, 26)).setY(-5), 1.8); if (s.v > 2 && Math.random() < dt * 12) W.foam(V(A.x.x, -5, A.z.x).addScaledVector(dir, -56).add(V(rnd(-8, 8), 0, rnd(-10, 10))), 2);
    for (const i of [1, -1]) if (!A.alive(J['deckw' + i]) && Math.random() < dt * 7) W.puff({ p: J.torso.g.localToWorld(V(i * 26, rnd(-40, 0), -10)), v: V(rnd(-2, 2), rnd(7, 12), rnd(-2, 2)), s: rnd(1.6, 3), l: rnd(2, 3.4), c: '#4b4f52', grow: 1.6 });
    A.bombs -= dt; if (A.bombs < 0 && s.st !== 'steam' && s.st !== 'aground') { A.bombs = 2.7; const from = V(A.x.x, 20, A.z.x).addScaledVector(dir, P.clone().sub(A.pos()).dot(dir) > 0 ? -44 : 60), t = rnd(2.3, 3), to = P.clone().addScaledVector(dir, s.v * t).add(V(rnd(-6, 6), 0, rnd(-6, 6))); A.hook('bomb', from, V((to.x - from.x) / t, (to.y - from.y) / t + G * t / 2, (to.z - from.z) / t)); W.sound('boom', from, .6); W.sparks(from, 14, 1.2, .8); }
    if (s.st === 'aground' && Math.random() < dt * 12) W.sparks(A.world(A.targets.find(t => t.id === 'heart')), 3, 1.2);
  }
  const hit = k => { const b = V(A.x.x, 6, A.z.x).addScaledVector(fwd(A.yaw.x), 88); W.thud(b, 1 + k); W.sound('crash', b, 1.2 + k); W.sparks(b, 60, 2.2, .3); W.quake(b, 1.4); };
  function crash() { const s = A.ship; hit(1); s.st = 'aground'; s.v = 5; const d = fwd(A.yaw.x); for (const [n, sp] of [['prow', 8], ['bow', 5]]) if (A.alive(J[n])) A.loosen(J[n], { dir: d.clone().multiplyScalar(-.2).add(V(d.z, .9, -d.x)).normalize(), speed: sp, mass: 700, spin: .3, shrink: .8 }); { const h = A.targets.find(t => t.id === 'heart'); h.shut = false; const c = A.core = new T.Mesh(new T.IcosahedronGeometry(5, 1), new T.MeshBasicMaterial({ color: '#ff9a2a' })); c.position.copy(h.at); c.raycast = () => {}; J.torso.g.add(c); } for (let i = 0; i < 5; i++) W.splash(V(A.x.x, 0, A.z.x).addScaledVector(d, 60).add(V(rnd(-20, 20), 0, rnd(-20, 20))), 1.6); A.hook('crash'); }

  /* ---- body and limbs ---- */
  function place(dt) {
    m.root.position.set(0, 0, 0); m.root.quaternion.identity(); const L = A.foot.L, R = A.foot.R, live = A.mode !== 'frozen' && A.mode !== 'off' && !A.ship;
    if (live) {
      idle += dt; let mx = (L.p.x + R.p.x) / 2, mz = (L.p.z + R.p.z) / 2; const up = L.t < 1 ? R : R.t < 1 ? L : null; if (up) { const o = up === L ? R : L, q = o.up || A.kicking ? .1 : .32; mx = mix(up.p.x, o.p.x, q); mz = mix(up.p.z, o.p.z, q); } else for (const [a, b] of [[L, R], [R, L]]) if (a.up) mz = mix(b.p.z, a.p.z, .24);
      const px = A.x.v, pz = A.z.v; spring(A.x, mx + A.off.x, 2.4, .8, dt); spring(A.z, mz + A.off.z, 2.4, .8, dt); spring(A.y, A.crouch, 3, .65, dt); const ax = (A.x.v - px) / Math.max(dt, .001), az = (A.z.v - pz) / Math.max(dt, .001), s = Math.sin(A.yaw.x), c = Math.cos(A.yaw.x), af = ax * s + az * c, al = ax * c - az * s;
      spring(A.yaw, A.yaw.x + wrap(L.yaw + wrap(R.yaw - L.yaw) / 2 - A.yaw.x), 2.5, .9, dt); spring(A.lean, A.leanTo - clamp(af * .035, -.16, .16), 2.5, .6, dt); spring(A.roll, clamp(al * .03, -.12, .12), 2.3, .4, dt); spring(A.twist, A.twistTo, 2.3, .75, dt); spring(A.swing, clamp((L.t < 1 ? -1 : R.t < 1 ? 1 : 0) * .3, -.3, .3), 1.8, .35, dt); spring(A.open, A.openTo || 0, 3, .8, dt);
    }
    const sh = A.shake, w = W.time * 4, k = A.legs, f = A.ship; m.open = A.parts.doors ? 0 : clamp(A.open.x, 0, 1); m.update({ t: A.fold, heat: clamp(A.heat / 100, 0, 1) * .66, time: idle }); const low = m.body.position.y + mix(BED, -14, ease(A.fold * 1.3)) - (f ? f.sink * 1.5 : 0);
    m.body.position.set(A.x.x + Math.sin(w) * 1.5 * sh * Math.cos(A.yaw.x), mix(low, A.y.x, k) + Math.abs(Math.sin(w * 1.5)) * .6 * sh + (f ? Math.sin(W.time * .8) * .5 : 0), A.z.x - Math.sin(w) * 1.5 * sh * Math.sin(A.yaw.x)); m.body.quaternion.setFromEuler(e0.set(f ? Math.sin(W.time * .6) * .006 + f.sink * .015 : 0, A.yaw.x, f ? Math.sin(W.time * .5) * .01 : 0, 'YXZ'));
    if (k > 0 || sh > 0) { q0.setFromEuler(e0.set(A.lean.x * k, (A.twist.x + Math.sin(w * .8) * .09 * sh) * k, (-A.roll.x + Math.sin(w) * .06 * sh) * k, 'YXZ')); J.torso.g.quaternion.multiply(q0); }
    J.head.g.quaternion.multiply(q1.setFromEuler(e0.set((-A.lean.x * .55 + A.look.y) * k, A.look.x * k, 0, 'YXZ')));
    for (const s of [1, -1]) if (A.alive(J['deck' + s])) J['deck' + s].g.quaternion.multiply(q1.setFromEuler(e0.set((-A.lean.x * .8 + clamp((A.z.v * Math.cos(A.yaw.x) + A.x.v * Math.sin(A.yaw.x)) * .012, -.1, .16)) * k, 0, 0))); m.root.updateMatrixWorld(true); // the coat hangs, so it swings out as the body leans
    if (k > 0) {
      const fr = fwd(A.yaw.x); for (const F of [L, R]) { const n = F.s > 0 ? 'L' : 'R', knee = fwd(F.yaw).add(V(Math.cos(F.yaw) * F.s * .2, 0, -Math.sin(F.yaw) * F.s * .2)); reach(J['thigh' + n], J['shin' + n], L1, L2, F.p, knee, knee, k); q1.setFromEuler(e0.set(F.t < 1 ? Math.sin(F.t * Math.PI) * .22 : 0, F.yaw, 0, 'YXZ')); J['shin' + n].g.getWorldQuaternion(q0); J['foot' + n].g.quaternion.slerp(q0.invert().multiply(q1), k); }
      for (const [n, s, wt, hand] of [['R', -1, A.wR, A.handR], ['L', 1, A.wL, A.handL]]) { J['arm' + n].g.quaternion.multiply(q1.setFromEuler(e0.set(A.swing.x * s * k, 0, 0))); J['fore' + n].g.quaternion.multiply(q1.setFromEuler(e0.set(-.1 * k, 0, 0))); if (wt * k > .01) { const back = fr.clone().multiplyScalar(-1).add(V(Math.cos(A.yaw.x) * s * .8, .15, -Math.sin(A.yaw.x) * s * .8)); reach(J['arm' + n], J['fore' + n], U1, U2, hand, back, fr, ease(wt) * k); } }
    }
    m.root.updateMatrixWorld(true); A.moveKin(dt);
  }
  A.restore = s => { A.spawn(); for (const t of A.targets) if (s.gone.includes(t.id)) { t.hp = 0; t.j.off = true; t.j.g.visible = false; } Object.assign(A.parts, s.parts); A.anger = s.anger; if (s.last) { A.legs = 0; A.fold = .98; A.mode = 'fold'; A.heat = 100; A.x.x = SX; A.z.x = SZ; A.yaw.x = Math.PI / 2; } };
  A.save = () => ({ gone: A.targets.filter(t => t.hp <= 0 && !/cover|heart|weak/.test(t.id)).map(t => t.id).concat(A.isDone() ? ['island', 'pad0', 'pad1', 'pad2', 'pad3', 'bay1', 'bay-1'] : []), parts: { ...A.parts }, anger: A.anger, last: !!A.isDone() });

  A.step = (dt, P) => {
    if (A.mode === 'off') { wreck.step(dt); return; }
    const c = A.pos(), a = wrap(Math.atan2(P.x - c.x, P.z - c.z) - A.yaw.x - A.twist.x), dist = Math.hypot(P.x - c.x, P.z - c.z), hy = J.head.g.matrixWorld.elements[13]; if (A.mode !== 'frozen') { A.look.x += (clamp(a, -.9, .9) - A.look.x) * Math.min(1, dt * 1.6); A.look.y += (clamp(Math.atan2(hy - P.y, Math.max(20, dist)) * .7, -.3, .8) - A.look.y) * Math.min(1, dt * 1.6); }
    if (/home|fold|ship/.test(A.mode)) last(dt, P);
    else if (A.mode === 'frozen') { A.freeze -= dt; A.heat = 30 + 70 * Math.max(0, A.freeze / FREEZE); if (A.crackIn > 0) { A.crackIn -= dt; if (A.crackIn <= 0) { A.freeze = Math.max(8, A.freeze - 8); for (const j of m.joints) if (j.box && A.alive(j) && Math.random() < .5) W.steam(j.box.c.clone().applyMatrix4(j.g.matrixWorld), 3, 1.5); W.sound('steam', chest(), 1.6); Fight.crack(); } } if (A.freeze < 3) { A.shake += (.12 - A.shake) * dt * 2; if (Math.random() < dt * 5) W.sound('groan', chest(), .6); } if (Math.random() < dt * 3.5) W.steam(A.world(A.vents[Math.random() * A.vents.length | 0]), 1, 1.2); if (A.freeze <= 0) wake(); }
    else {
      if (A.pending && wet()) { A.pending = false; A.boiling = 0; A.heat = 78; } if (A.heat >= 100 && !A.pending) { A.pending = true; A.hook('over'); }
      walkFeet(dt); think(dt, P);
      if (A.pending) { // boiling over. Where you stand decides how it moves last, and so which pose it freezes in
        A.heat = 100; A.boiling += dt; const k = A.clock / slow(), d = dockOf();
        if (A.mode === 'broad' && k > 2.6 && A.wL > .9) freeze('broad'); else if (A.mode === 'slump' && A.clock > 1.6) freeze('broad'); else if (A.mode === 'knee' && done === 2 && A.t < 3.4) freeze('knee'); else if (A.mode === 'launch' && done && A.clock > 1 && down()) freeze('back');
        else if (!/broad|knee|launch|slump/.test(A.mode) && down() && d) { A.kicking = null; if (A.boiling > 14) set('slump', 3); else if (P.z > 104 && Math.abs(P.x - d.x) < 40) start('knee', P); else if (P.z < 22 && !A.parts.pads) start('launch', P); else start('broad', P); }; }
    }
    flyJets(dt, P); if (A.mode !== 'off') { Fight.step(dt); place(dt); } wreck.step(dt); for (const r of W.bodies) if (r.arm && W.time > r.arm) { r.arm = 0; r.body.collisionFilterMask = 7; }
  };
  return A;
})();

/* Giant Hunts: Grapnel, 100 m. It starts as a kraken in a ring of wrecks. Each of its eight arms is a chain with its own
   weight, its own heat and its own mind. Cut four and it sinks to where you can reach its eyes. Then it stands up. */
const Grapnel = (() => {
  const W = World, A = { id: 'grapnel', name: 'Grapnel', arena: 'wrecks', about: '100 m kraken', reach: 34, solidFor: /ten|mantle|torso|pelvis|thigh|hand|fore|arm/, tieable: null, finalMode: 'heart', keep: true, perch: true, PARTS: [['arms', 'Four arms'], ['eyes', 'Eyes'], ['anchor', 'Anchor']], playerAt: [Math.sin(.393) * 62, 6, Math.cos(.393) * 62],
    WAY: { sea: 'The whole kraken is frozen. Climb to an eye', hook: 'It froze with its arm down on the deck. Run up that arm', tall: 'It is frozen. Cable to its chest' },
    TEXT: { start: 'Eight arms, and each one overheats on its own. Shoot one while it lies on a deck', warn: { slam: 'An arm is coming down. Get to the side', wrap: 'It is pulling a ship under. Shoot the boiler to burn that arm', ink: 'It is spitting ink. Keep moving', hook: 'The hook is coming down. Get to the side', fist: 'Its fist is coming down. Get to the side' }, piece: { arms: n => n + (n === 1 ? ' more arm' : ' more arms') + ' and it cannot hold itself up', eyes: () => 'One eye out. Now the other' }, broken: { arms: 'It cannot hold itself up. Its eyes are coming down to you', eyes: 'It is standing up. Hold on', anchor: 'The anchor is out' }, fold: 'Its heart is open. Smash it', last: 'Its heart is open. Smash it', climbLast: 'Smash the heart in its chest', big: 'Heart open', heart: 'It is going over. Get back to a ship', hatch: ['', ''] }, top: 0, fold: 1, mode: 'off', heat: 0, anger: 0, parts: {}, freeze: 0, hold: 1 };
  const FREEZE = A.FREEZE = 45, BED = -32, STAND = 19.7, ICE = 22, NEED = 4, L1 = 21.1, L2 = 20.5, SOLE = 8, U1 = 15, U2 = 15, SIDE = 13, { spring, S, basis, reach, fwd } = Rig; Rig.give(A);
  const q0 = new T.Quaternion(), q1 = new T.Quaternion(), qa = new T.Quaternion(), qb = new T.Quaternion(), e0 = new T.Euler(), wreck = A.wreck = new Mechs.Debris(W.scene, 26), DEG = [67.5, 22.5, 157.5, 112.5], LEN = [], HD = []; let m, J, idle = 0, arms = [], anchor = null, core = null, done = 0, lastHit = null, tints = [];
  A.arms = () => arms;

  A.spawn = () => {
    const names = ['mantle1', 'mantle-1', 'torso', 'pelvis', 'thighL', 'thighR', 'armL', 'armR', 'foreL', 'foreR', 'handL', 'handR']; for (let i = 0; i < 8; i++) for (let k = 1; k < 8; k++) names.push('ten' + i + k);
    m = A.build('grapnel', names); J = m.named; m.update({ t: 1 }); for (let k = 0; k < 8; k++) { LEN[k] = k < 7 ? Math.abs(J['ten0' + (k + 1)].g.position.y) : J.ten07.box.h.y * 2; HD[k] = J['ten0' + k].box.h.z * .9; }
    Object.assign(A, { mode: 'idle', phase: 'arms', t: 3, clock: 0, heat: 0, body: 0, anger: 0, freeze: 0, pose: '', x: S(0), z: S(0), y: S(STAND), yaw: S(0), lean: S(0), roll: S(0), twist: S(0), sea: S(0), leanTo: 0, twistTo: 0, crouch: STAND, wL: 0, wR: 0, fold: 1, shake: 0, shakeT: 5, warned: false, dead: false, crumble: 0, top: 0, cd: 5, inkCd: 16, cut: 0, pending: false, boiling: 0, hold: 1, fall: 0, fv: 0, side: 'L', go: V(), aim: V(), core: null });
    A.handL = V(30, 40, 20); A.handR = V(-30, 40, 20); A.foot = { L: { p: V(SIDE, BED + SOLE, 0), t: 1, s: 1, yaw: 0 }, R: { p: V(-SIDE, BED + SOLE, 0), t: 1, s: -1, yaw: 0 } }; A.parts = { arms: 0, eyes: 0, anchor: 0 }; core = null; lastHit = null;
    // the anchor is a piece of its own, so it can be pulled out
    const am = J.torso.g.children.find(o => o.isMesh && o.material === m.mats.steel); anchor = { name: 'anchor', g: new T.Group(), parent: J.torso, plates: [], off: false }; J.torso.g.add(anchor.g); am.geometry.computeBoundingBox(); const c = am.geometry.boundingBox.getCenter(V()), h = am.geometry.boundingBox.getSize(V()).multiplyScalar(.5); anchor.g.position.copy(c); anchor.g.add(am); am.position.copy(c).negate(); am.part = { j: anchor }; anchor.box = { c: V(), h }; am.geometry.boundingBox.translate(c.clone().negate()); am.geometry.translate(-c.x, -c.y, -c.z); am.position.set(0, 0, 0); am.geometry.computeBoundingSphere(); anchor.g.updateMatrixWorld(true);
    arms = []; for (let i = 0; i < 8; i++) {
      const s = i < 4 ? 1 : -1, a = { i, az: s * DEG[i % 4] * D, js: [0, 1, 2, 3, 4, 5, 6, 7].map(k => J['ten' + i + k]), N: [], V: [], D: [], st: 'rest', t: 0, heat: 0, freeze: 0, cut: false, ship: W.ships[i], to: V(), hit: false, w: 0, ph: i * 1.7, pend: false, mats: new Set() }; a.d = fwd(a.az); a.aim = a.az;
      for (const j of a.js) j.g.traverse(o => { if (o.isMesh && o.part && o.part.j === j && o.part.armour) a.mats.add(o.material); }); A['hand' + i] = V(); A['w' + i] = 0; arms.push(a);
    }
    A.targets = arms.map(a => ({ id: 'arm' + a.i, part: 'arms', j: a.js[1], at: V(0, -LEN[1] * .8, HD[1]), hp: 3, shut: true, wide: 3 })).concat([1, -1].map(s => ({ id: 'eye' + s, part: 'eyes', j: J['eye' + s], at: V(0, 0, 1.5), hp: 3, shut: true, wide: 4 })), [{ id: 'anchor', part: 'anchor', j: anchor, at: V(0, 0, h.z), hp: 4, shut: true, wide: 4 }]);
    const V0 = (j, at, id, w = 0) => ({ j, at, id, w }); A.all = { arms: arms.map(a => V0(a.js[4], V(0, -3, 0), 'arm')), boil: W.ships.map(s => V0({ g: s.g }, s.boiler, 'boiler', -.3)), eyes: [1, -1].map(s => V0(J['eye' + s], V(0, 0, 1.5), 'eye')), chest: [1, -1].map(s => V0(J.torso, V(s * 3.4, 13, 9.8), 'chest')) }; A.vents = [];
    A.steamAt = [['torso', .55, .1, .8, 2], ['torso', -.55, .1, .8, 2], ['mantle1', .5, .1, .8], ['mantle-1', -.5, .1, .8]];
    m.root.updateMatrixWorld(true); place(.001, true); for (const k of A.kin()) k.first = true;
  };
  const chest = () => V(A.x.x, A.fold > .5 ? 34 : 44, A.z.x), slow = () => 1 - A.anger * .1, kraken = () => A.fold > .98, me = () => Player.p, onIt = () => A.hook('riding'), shipOf = p => W.shipAt(p.x, p.z, 1);
  A.pos = () => V(A.x.x, 0, A.z.x); A.isDone = () => !!(A.parts.arms && A.parts.eyes && A.parts.anchor); A.openNow = () => !!A.parts.anchor; A.throwDir = () => fwd(A.yaw.x);
  A.iced = () => { if (A.mode === 'frozen') return A.freeze; const a = focus(); return a && a.freeze > 0 ? a.freeze : 0; };
  const armOf = j => { const r = /^ten(\d)/.exec(j.name); return r ? arms[+r[1]] : null; };
  // the arm the screen talks about: the one you stand on, then one that is frozen, then the last one you hit
  function focus() { const at = Player.mode === 'on' && Player.at ? armOf(Player.at.j) : null; if (at && !at.cut) return at; const ice = arms.filter(a => a.freeze > 0 && !a.cut).sort((a, b) => a.N[5].distanceTo(me()) - b.N[5].distanceTo(me()))[0]; return ice || (lastHit && !lastHit.cut ? lastHit : null); }

  /* ---- arms. Nine points on a chain. Every point is pulled towards where the arm wants to be, late towards the tip,
     then the links are put back to their own length. That is what gives it weight ---- */
  const p0 = V(), p1 = V(), p2 = V(), t0 = V(), t1 = V(), want = Array.from({ length: 9 }, () => V()), dirA = V(), dirB = V(), side = V(), front = V();
  function walk(curve) { // spreads the points along a line by the length of each link
    let c = 0, at = curve[0].clone(); want[0].copy(at); for (let k = 0; k < 8; k++) { let left = LEN[k]; while (left > 0) { const b = curve[c + 1]; if (!b) { t0.copy(curve[curve.length - 1]).sub(curve[curve.length - 2]).normalize(); at.addScaledVector(t0, left); break; } const d = at.distanceTo(b); if (d > left) { at.addScaledVector(t0.copy(b).sub(at).normalize(), left); left = 0; } else { left -= d; at.copy(b); c++; } } want[k + 1].copy(at); }
  }
  const polar = (r, y, d) => V(A.x.x + d.x * r, y, A.z.x + d.z * r);
  function shape(a) {
    const R = a.R, d = a.d0, sea = A.sea.x, w = W.time, o = Math.sin(w * .55 + a.ph), base = [R, R.clone().addScaledVector(d, 9).setY(R.y - 5)], to = V(a.to.x - A.x.x, 0, a.to.z - A.z.x), at = to.length(), dir = fwd(a.aim), out = (r, y) => base.push(polar(r, y, dir));
    if (A.fold < .9) { // standing: the arms trail out behind it on the water like the tails of a coat
      const b = fwd(A.yaw.x + Math.PI + (a.i < 4 ? -1 : 1) * [.35, .8, .5, 1.1][a.i % 4]); base[1] = R.clone().add(V(b.x * 5, -4, b.z * 5)); if (a.st === 'rest' || a.st === 'back') { base.push(R.clone().add(V(b.x * 13, 0, b.z * 13)).setY(1), R.clone().add(V(b.x * 34 + o * 4, 0, b.z * 34 - o * 4)).setY(-1), R.clone().add(V(b.x * 58 - o * 9, 0, b.z * 58 + o * 9)).setY(-2.5)); return base; }
    }
    if (a.st === 'rest' || a.st === 'back') { const y = sea; dir.copy(d).applyAxisAngle(UP, o * .07); if (sea < -9) { out(33, -6); out(43 + o * 2, 5); out(44, 18 + o * 2); out(37, 26); out(31, 20); } else { out(31, 11 + o * 1.2); out(43, 5 + o); out(49, -7); out(50, -30); } return base; }
    const u = a.d, q = (l, y) => base.push(V(R.x + u.x * l, y, R.z + u.z * l)), z = a.d0.clone().add(u).normalize(); base[1] = V(R.x + z.x * 9, R.y - 6, R.z + z.z * 9); // it leaves the body already turning towards the target
    if (sea > -9) q(18, 11); else q(18, 3);
    if (a.st === 'rear') { q(25, 26); q(30, 42); q(26, 58); q(16, 66); }
    else if (a.st === 'slam' || a.st === 'lie') { const L = Math.hypot(a.to.x - R.x, a.to.z - R.z), y = a.st === 'slam' ? -3 : 1.6; q(Math.max(26, L - 14), W.DECK + y + 1.6); q(L + 40, W.DECK + y); }
    else if (a.st === 'wrap') { const y = -14 * a.ship.sink; q(34, 15 + y); q(43, 11 + y); q(57, 9 + y); q(60.5, 1 + y); q(57, -9 + y); }
    return base;
  }
  function arm(a, dt, snap) {
    const root = J['root' + a.i]; a.R = root.g.getWorldPosition(a.R || V()); a.d0 = fwd(a.az); if (a.cut || !A.alive(a.js[1])) return; const w = A['w' + a.i], fr = a.freeze > 0 || A.mode === 'frozen';
    if (!fr || snap) {
      walk(shape(a)); if (w > .01) { // the tip goes for a point on its own body
        const tip = A['hand' + a.i], g = want.map(p => p.clone()), sum = LEN.reduce((x, y) => x + y); g[8].copy(tip); const far = Math.min(1, sum * .94 / (tip.distanceTo(a.R) || 1)); if (far < 1) g[8].lerpVectors(a.R, tip, far); const mid = g[8].clone().lerp(a.R, .5), o = V(mid.x - A.x.x, 0, mid.z - A.z.x).normalize(); for (let k = 2; k < 8; k++) g[k].lerpVectors(a.R, g[8], k / 8).addScaledVector(o, Math.sin(k / 8 * Math.PI) * 24).add(V(0, Math.sin(k / 8 * Math.PI) * 8, 0)); g[1].copy(want[1]);
        for (let n = 0; n < 5; n++) { g[8].copy(far < 1 ? g[8] : tip); for (let k = 7; k > 0; k--) g[k].sub(g[k + 1]).setLength(LEN[k]).add(g[k + 1]); for (let k = 1; k < 9; k++) g[k].sub(g[k - 1]).setLength(LEN[k - 1]).add(g[k - 1]); } for (let k = 1; k < 9; k++) want[k].lerp(g[k], w);
      }
      if (snap || !a.N.length) { a.N = want.map(p => p.clone()); a.V = want.map(() => V()); a.D = a.V.map((_, k) => k < 8 ? want[k + 1].clone().sub(want[k]).normalize() : V()); }
      else {
        // every link turns towards where it should point, on its own spring. The tip is the slowest
        const om = w > .05 ? 15 : a.st === 'slam' ? 6.5 : a.st === 'lie' ? 7 : a.st === 'rear' ? 4.4 : a.st === 'wrap' ? 2.6 : 2, z = a.st === 'slam' ? .8 : .85, n = Math.ceil(dt * 90), h = dt / n, flail = A.phase === 'heart' && a.st === 'rest' ? 1 : 0, rode = a.rode > .4 ? 1 : 0;
        for (let k = 0; k < 8; k++) { const x = a.D[k], v = a.V[k], o = om * (1 - .05 * k * (w > .05 || a.st === 'slam' ? .2 : 1)); t1.copy(want[k + 1]).sub(want[k]).normalize(); if (rode && k > 1) { t1.y += Math.sin(W.time * 4.6 + k * .5) * .22 + .08; t1.addScaledVector(t0.set(a.d.z, 0, -a.d.x), Math.sin(W.time * 3.3 + k * .4) * .3); } if (flail && k > 1) t1.y += Math.sin(W.time * 2.4 + a.ph + k * .4) * .55 + .35; t1.normalize(); if (t1.dot(x) < -.9) t1.y += .5; for (let q = 0; q < n; q++) { v.addScaledVector(t0.copy(t1).sub(x).multiplyScalar(o * o).addScaledVector(v, -2 * z * o), h); x.addScaledVector(v, h).normalize(); v.addScaledVector(x, -v.dot(x)); } }
        for (let k = 0; k < 8; k++) a.N[k + 1].copy(k ? a.N[k] : a.R).addScaledVector(a.D[k], LEN[k]);
      }
    }
    a.N[0].copy(a.R); for (let k = 0; k < 8; k++) { const x = a.N[k + 1]; t0.copy(x).sub(a.N[k]); if (t0.lengthSq() < .01) t0.copy(a.d); const y = x.y; x.copy(a.N[k]).addScaledVector(t0.normalize(), LEN[k]); if (!fr && (a.st === 'slam' || a.st === 'lie')) { const f = W.DECK + HD[k] + .25, on = W.shipAt(x.x, x.z, -.5); if (on && !on.down && x.y < f) { x.y = f; a.D[k].copy(x).sub(a.N[k]).normalize(); if (a.V[k].y < 0) a.V[k].y *= -.1; if (a.st === 'slam' && !a.hit && k > 3) land(a, on); } } }
    root.g.updateMatrixWorld(true); root.g.getWorldQuaternion(qa); a.ds = (a.ds || a.d.clone()).lerp(a.d, Math.min(1, dt * 3)); side.crossVectors(dirA.copy(a.ds).normalize(), UP).normalize();
    for (let k = 0; k < 8; k++) { dirB.copy(a.N[k + 1]).sub(a.N[k]).normalize(); side.addScaledVector(dirB, -side.dot(dirB)).normalize(); front.crossVectors(side, dirB); basis(dirB, front, qb); const g = a.js[k].g; g.position.y = k ? -LEN[k - 1] : 0; g.quaternion.copy(qa.invert().multiply(qb)); qa.copy(qb); }
  }
  const near = (a, p) => { let best = 1e9; for (let k = 3; k < 8; k++) { t0.copy(a.N[k + 1]).sub(a.N[k]); const l = t0.lengthSq(), u = clamp(t1.copy(p).sub(a.N[k]).dot(t0) / l, 0, 1); t1.copy(a.N[k]).addScaledVector(t0, u).sub(p); best = Math.min(best, Math.hypot(t1.x, t1.z) + Math.max(0, Math.abs(t1.y) - 5)); } return best; };
  function lash(a, dmg, r) { const p = Player.mid(); if (Player.mode === 'on' || near(a, p) > r) return false; const s = V(a.d.z, 0, -a.d.x), k = s.dot(V(p.x - a.to.x, 0, p.z - a.to.z)) >= 0 ? 1 : -1; A.hook('lash', s.multiplyScalar(k), dmg); return true; }
  function land(a, ship) { a.hit = true; const p = V(a.to.x, W.DECK + .4, a.to.z); W.thud(p, 1.1); W.quake(p, .8); W.push(p, 26, 8, 1); for (let i = 0; i < 5; i++) W.splash(V(a.to.x + a.d.x * (i % 2 ? 14 : -14) + rnd(-8, 8), 0, a.to.z + a.d.z * (i % 2 ? 14 : -14) + rnd(-8, 8)), .8); ship.roll += .05; lash(a, 34, 5.2); if (Player.mode === 'ground' && Player.v.y <= 0 && shipOf(me()) === ship) { Player.v.y = 7; Player.mode = 'air'; Player.p.y += .2; } boil(a, 4); }
  const mode = (a, st) => { a.st = st; a.t = 0; a.hit = false; a.rode = 0; };
  function boil(a, n) { if (a.freeze > 0 || a.cut || A.phase === 'heart') return; a.heat = Math.min(100, a.heat + n); if (a.heat >= 100 && !a.pend) { a.pend = true; A.hook('armhot'); if (a.st === 'rest') strike1(a, 'slam'); } }
  function ice(a) { a.freeze = ICE; a.pend = false; a.heat = 100; a.ship.want = a.st === 'wrap' ? -.04 : a.ship.want; for (const v of a.V) v.set(0, 0, 0); W.sound('steam', a.N[5], 1.3); W.sound('groan', a.N[3], 1); for (let k = 2; k < 8; k++) W.steam(a.N[k], 3, 1.1); A.targets[a.i].shut = false; A.hook('armice', a.st); }
  function melt(a) { a.freeze = 0; a.heat = 30; A.targets[a.i].shut = true; A.hook('armwake', armOf((Player.mode === 'on' && Player.at && Player.at.j) || { name: '' }) === a); a.ship.want = 0; mode(a, 'back'); a.rode = .1; W.sound('groan', a.N[4], 1); }
  function strike1(a, k, to) { // rears up first, so you can see it coming
    const s = to || shipOf(me()) || a.ship, p = Player.mode !== 'on' && shipOf(me()) === s ? me() : s.g.position; a.ship2 = s; lead(a, s, p); a.kind = k; mode(a, k === 'wrap' ? 'wrap' : 'rear'); a.long = k === 'wrap' ? 11 * slow() + 1.6 : 2.2 * slow(); if (k === 'wrap') { a.to.copy(s.g.position).setY(0); turn(a); a.ship.want = -.13; W.sound('groan', s.g.position, 1.3); } else W.sound('roar', a.N[4], .8); A.hook('warn', k);
  }
  function lead(a, s, p) { const c = s.g.position, dx = p.x - c.x, dz = p.z - c.z, x = clamp((dx * Math.cos(s.a) - dz * Math.sin(s.a)) * s.f, -8, 3) * s.f, z = clamp(dx * Math.sin(s.a) + dz * Math.cos(s.a), -5, 6); a.to.set(c.x + Math.cos(s.a) * x + Math.sin(s.a) * z, 0, c.z - Math.sin(s.a) * x + Math.cos(s.a) * z); turn(a); }
  const turn = a => { const w = Math.atan2(a.to.x - a.R.x, a.to.z - a.R.z); a.aim = a.az + clamp(wrap(w - a.az), -1.15, 1.15); a.d.copy(fwd(a.aim)); };
  function armThink(a, dt) {
    if (a.cut) return; if (A['w' + a.i] > 0 && !sw('' + a.i)) { A['w' + a.i] *= Math.exp(-dt * 4); if (A['w' + a.i] < .015) A['w' + a.i] = 0; } const w = A['w' + a.i]; a.t += dt; const rider = Player.mode === 'on' && Player.at && armOf(Player.at.j) === a;
    if (a.freeze > 0) { a.freeze -= dt; a.heat = 25 + 75 * Math.max(0, a.freeze / ICE); if (Math.random() < dt * 5) W.steam(a.N[2 + (Math.random() * 6 | 0)], 1, .8); if (a.freeze <= 0) melt(a); return; }
    if (!a.pend) a.heat = Math.max(0, a.heat - dt * (a.st === 'rest' ? 4 : a.st === 'back' ? 3 : .6)); if (rider) { a.rode = (a.rode || 0) + dt; if (a.rode > 4.5 && a.st !== 'rest') mode(a, 'back'); } else a.rode = 0; if (w > .01) return;
    const s = a.ship2 || a.ship;
    if (a.st === 'rear') { if (a.t < a.long - .55 && Player.mode !== 'on' && shipOf(me()) === s) lead(a, s, me()); if (a.t > a.long) { mode(a, 'slam'); W.sound('jet', a.N[5], 1.4); } }
    else if (a.st === 'slam') { if (a.hit && a.t > .9 || a.t > 2.2) { const h = a.hit; mode(a, 'lie'); a.hit = h; a.long = rnd(3.6, 5) * slow(); a.slide = Math.random() < .3 + A.anger * .2 ? .9 : 99; } }
    else if (a.st === 'lie') { if (a.pend) return ice(a); // it stays down for a while, and may drag itself along the deck after you
      if (a.t > a.slide && a.t < a.slide + 1.5 && !s.down) { const r = V(Math.cos(s.a), 0, -Math.sin(s.a)), k = clamp(r.dot(V(me().x - a.to.x, 0, me().z - a.to.z)), -1, 1), c = s.g.position, x = r.dot(V(a.to.x - c.x, 0, a.to.z - c.z)) * s.f; if (!(x > 3 && k * s.f > 0 || x < -8 && k * s.f < 0) && shipOf(me()) === s) { a.to.addScaledVector(r, k * 13 * dt); turn(a); if (Math.random() < dt * 30) W.sparks(a.N[5].clone().setY(W.DECK + .5), 2, .7); if (!a.swept && Player.p.y < W.DECK + 3.2 && lash(a, 20, 3.6)) a.swept = true; } } else a.swept = false;
      if (a.t > a.long) mode(a, 'back'); }
    else if (a.st === 'wrap') { const h = a.ship; if (a.pend && a.t > 1.6) return ice(a); if (a.t > 1.6 && !a.hit) { a.hit = true; W.thud(h.g.position.clone().setY(W.DECK + 1), .7); } if (a.t > 2 && Math.random() < dt * 1.4) W.sound(Math.random() < .5 ? 'groan' : 'clang', h.g.position, .6); if (a.t > 2 && Math.random() < dt * 12) W.foam(V(h.g.position.x + rnd(-14, 14), 0, h.g.position.z + rnd(-14, 14)), 1.2); if (a.t > a.long && !h.down) { h.down = true; W.sound('crash', h.g.position, 1.4); A.hook('sunk', shipOf(me()) === h); } if (a.t > a.long + 4) { h.want = 0; mode(a, 'back'); } }
    else if (a.st === 'back') { if (a.t > 2.6) { a.ship2 = null; mode(a, 'rest'); } a.d.copy(fwd(a.az)); a.aim = a.az; if (a.pend && a.t > 1.5) strike1(a, 'slam'); }
    else { a.d.copy(fwd(a.az)); a.aim = a.az; if (a.pend && a.t > .5) strike1(a, 'slam'); }
  }
  function direct(dt, P) { // which arm goes next, and at what
    A.cd -= dt; if (A.cd > 0 || !/arms|eyes|stand/.test(A.phase) || A.fold > .02 && A.fold < .98 || A.fall) return; const busy = arms.filter(a => !a.cut && !/rest|back/.test(a.st) && a.freeze <= 0), free = arms.filter(a => !a.cut && a.st === 'rest' && a.freeze <= 0 && A['w' + a.i] < .01); if (!free.length || busy.length > (A.anger ? 1 : A.cut > 1 ? 1 : 0) || A.phase === 'stand' && busy.length) { A.cd = .6; return; }
    const s = Player.mode === 'on' ? null : shipOf(P), up = W.ships.filter(q => !q.down).length; A.cd = rnd(1.6, 3) * slow() + (A.phase === 'arms' ? 0 : 2.5);
    if (A.phase === 'stand') { const c = free.filter(a => !a.ship.down && a.ship.want === 0 && reachable(a, a.ship) && a.ship !== s); if (up > 4 && c.length && Math.random() < .35) strike1(c[Math.random() * c.length | 0], 'wrap', c[0] && undefined); return; }
    const can = s && !s.down ? free.filter(a => reachable(a, s)).sort((a, b) => (a.ship === s ? -1 : 0) - (b.ship === s ? -1 : 0)) : []; const w = free.filter(a => !a.ship.down && a.ship.want === 0);
    if (up > 4 && w.length && (!can.length || Math.random() < .24 && A.clock > 25)) { const own = w.find(a => a.ship === s); return strike1(own && Math.random() < .6 ? own : w[Math.random() * w.length | 0], 'wrap'); }
    const E = A.targets.filter(t => t.part === 'eyes' && t.hp > 0).map(t => A.world(t)); if (A.phase === 'eyes' && E.length && E.every(q => q.distanceTo(P) > 64)) { if (W.time - (A.toldAt || -99) > 9) { A.toldAt = W.time; A.hook('hint', 'Its eyes are on the far side. Swing round to its face'); } }
    else if (A.phase === 'eyes' && W.time - (A.toldAt || -99) > 14) { A.toldAt = W.time; A.hook('hint', 'Shoot its eyes until it freezes'); }
    else if (A.phase === 'arms' && !can.length && W.time - (A.toldAt || -99) > 9) { A.toldAt = W.time; A.hook('hint', 'No arm can reach you here. Cross to another ship'); }
    if (can.length) strike1(can[Math.random() < .7 ? 0 : Math.random() * can.length | 0], 'slam', s);
  }
  const reachable = (a, s) => A.phase === 'stand' ? a.R && a.R.distanceTo(s.g.position) < 58 : Math.abs(wrap(s.a - a.az)) < .9;
  A.hands = () => { if (A.phase === 'heart') return []; const f = A.mode === 'frozen' ? [] : arms.filter(a => !a.cut && a.st === 'rest' && a.freeze <= 0 && a.t > .4).map(a => '' + a.i); return kraken() ? f : f.concat(['L', 'R']); };

  /* ---- ink ---- */
  function ink(dt, P) { if (A.phase === 'stand' || !kraken() || A.mode !== 'idle' || Player.mode === 'on') return; A.inkCd -= dt; if (A.inkCd > 0) { if (A.inkN > 0 && A.inkCd > 90) return; return; } A.inkCd = rnd(13, 19) * slow(); const e = [1, -1].map(s => J['eye' + s]).filter(A.alive); if (!e.length) return; const o = e.map(j => j.g.localToWorld(V(0, -6, 6))).sort((a, b) => a.distanceTo(P) - b.distanceTo(P))[0]; A.hook('warn', 'ink'); W.sound('jet', o, 1); for (let i = 0; i < 3; i++) { const to = P.clone().add(V(rnd(-9, 9), -2, rnd(-9, 9))), t = clamp(o.distanceTo(to) / 34, 1.2, 2.6); A.hook('bomb', o.clone(), V((to.x - o.x) / t, (to.y - o.y) / t + G * t / 2, (to.z - o.z) / t), true); } }

  /* ---- standing: it steps, swings the hook down on your ship, and the hook sticks ---- */
  const down = () => A.foot.L.t >= 1 && A.foot.R.t >= 1, set = (k, t) => { A.mode = k; A.t = t; A.clock = 0; A.toldAt = 0; done = 0; };
  function lift(f, c, yaw) { const s = f.s * SIDE; f.from = f.p.clone(); f.to = V(c.x + Math.cos(yaw) * s, BED + SOLE, c.z - Math.sin(yaw) * s); f.y0 = f.yaw; f.y1 = yaw; f.t = 0; f.dur = 1.35 * slow(); }
  function feet(dt) { for (const f of [A.foot.L, A.foot.R]) if (f.t < 1) { f.t = Math.min(1, f.t + dt / f.dur); const e = ease(f.t); f.p.lerpVectors(f.from, f.to, e); f.p.y += Math.sin(Math.PI * f.t) * 7; f.yaw = f.y0 + wrap(f.y1 - f.y0) * e; if (Math.random() < dt * 24) W.foam(V(f.p.x + rnd(-7, 7), 0, f.p.z + rnd(-7, 7)), 1.8); if (f.t >= 1) { A.y.v -= 3; W.quake(V(f.p.x, 0, f.p.z), .7); W.sound('boom', V(f.p.x, -8, f.p.z), .7); W.splash(V(f.p.x, 0, f.p.z), .8); } } }
  // moves to a place, one foot and then the other. True when it stands there
  function to(c, yaw) { if (!down()) return false; const n = A.side, f = A.foot[n], o = A.foot[n === 'L' ? 'R' : 'L'], off = q => { const s = q.s * SIDE; return Math.hypot(q.p.x - c.x - Math.cos(yaw) * s, q.p.z - c.z + Math.sin(yaw) * s) + Math.abs(wrap(q.yaw - yaw)) * 14; }; const q = off(f) > off(o) ? f : o; if (off(q) < 2.5) return true; const turn = clamp(wrap(yaw - q.yaw), -1.1, 1.1); lift(q, c, Math.abs(wrap(yaw - q.yaw)) > 1.1 ? q.yaw + turn : yaw); A.side = q.s > 0 ? 'R' : 'L'; return false; }
  function stand(dt, P) {
    const s = slow(), face = Math.atan2(P.x - A.x.x, P.z - A.z.x), rel = wrap(face - A.yaw.x); A.clock += dt; A.t -= dt; let wl = 0, wr = 0, rate = 3; A.crouch = STAND; A.leanTo = .05; A.twistTo = 0;
    if (A.mode === 'idle') {
      A.twistTo = clamp(rel, -.5, .5); if (onIt()) { A.t = Math.max(A.t, 1.2); if (Math.hypot(A.x.x, A.z.x) > 4) to(V(), A.foot.L.yaw); }
      else if (Math.abs(rel) > .7) to(A.go, A.yaw.x + clamp(rel, -1, 1)); else if (A.t <= 0 && down()) { const q = shipOf(P); if (q && !q.down) { A.aim.copy(P); A.ship = q; A.go.copy(fwd(q.a)).multiplyScalar(40); A.arm = wrap(face - A.yaw.x) > 0 === false ? 'R' : Math.random() < .65 ? 'R' : 'L'; A.hook('warn', A.arm === 'R' ? 'hook' : 'fist'); W.sound('groan', chest(), 1); set('swing', 12); } else { A.t = 1.5; if (Math.hypot(A.go.x, A.go.z) > 3) { A.go.set(0, 0, 0); to(A.go, A.yaw.x); } } }
    } else if (A.mode === 'swing') { // walk up, arm back, down
      const h = A['hand' + A.arm], q = A.arm === 'L' ? 1 : -1, r = V(Math.cos(A.yaw.x) * q, 0, -Math.sin(A.yaw.x) * q), k = done ? A.clock : 0; if (!done) { if (A.t > 0 && shipOf(P) === A.ship) A.aim.lerp(P, Math.min(1, dt * 3)); if (to(A.go, A.ship.a) || A.t < 2) { done = 1; A.clock = 0; A.toldAt = 0; } }
      const c = A.ship.g.position, dx = A.aim.x - c.x, dz = A.aim.z - c.z, x = clamp((dx * Math.cos(A.ship.a) - dz * Math.sin(A.ship.a)) * A.ship.f, -8, 3) * A.ship.f, T0 = V(c.x + Math.cos(A.ship.a) * x - Math.sin(A.ship.a) * 4, W.DECK + (q < 0 ? 11 : 5.5), c.z - Math.sin(A.ship.a) * x - Math.cos(A.ship.a) * 4), up = V(A.x.x, 62, A.z.x).addScaledVector(r, 24).addScaledVector(fwd(A.yaw.x), 6);
      const w = 1; if (q > 0) wl = w; else wr = w; rate = 5; A.twistTo = k < 1.1 ? q * .4 : -q * .25; A.leanTo = k < 1.1 ? -.05 : .6; A.crouch = k < 1.1 ? STAND : STAND - 18; if (k < 1.1 * s) h.lerp(up, Math.min(1, dt * 4)); else { const u = Math.min(1, (k - 1.1 * s) / .5); A.h0 = A.h0 || h.clone(); h.lerpVectors(A.h0, T0, u * u); if (u >= 1 && done < 2) { done = 2; A.t = 3.6 * s; W.thud(T0.clone().setY(W.DECK + .3), 1.3); W.push(T0, 24, 8, 1); W.sound('clang', T0, 1.4); A.ship.roll += .07; A.hook('claw', V(T0.x, 0, T0.z)); chill(8); } if (done === 2 && A.t <= 0) { A.h0 = null; set('idle', 1.4 * s); } }
      if (done < 2 && k < .1) A.h0 = null;
    }
    A.wL = mix(A.wL, sw('L') ? A.wL : wl, Math.min(1, dt * rate)); A.wR = mix(A.wR, sw('R') ? A.wR : wr, Math.min(1, dt * rate));
  }
  const sw = s => Fight.s && Fight.s.ph && Fight.s.s === s, chill = n => { if (A.mode !== 'frozen' && A.phase !== 'heart' && A.phase !== 'arms') { A.body = Math.min(100, A.body + n); if (A.body >= 100 && !A.pending) { A.pending = true; A.boiling = 0; A.hook('over'); } } };
  function freeze(pose) { A.mode = 'frozen'; A.freeze = FREEZE; A.pose = pose; A.pending = false; A.body = 100; A.shake = 0; A.shakeT = 4; for (const f of [A.foot.L, A.foot.R]) f.t = 1; W.sound('groan', chest(), 1.4); W.sound('steam', chest(), 1.3); for (let i = 0; i < 8; i++) W.steam(chest().add(V(rnd(-16, 16), rnd(-14, 20), rnd(-16, 16))), 4, 1.6); A.hook('freeze', pose); }
  function wake() { A.freeze = 0; A.body = 28; A.pose = ''; A.shakeT = -.01; A.warned = false; A.h0 = null; for (const f of [A.foot.L, A.foot.R]) f.t = 1; W.sound('roar', chest(), 1.4); set('idle', 2.4); A.hook('wake'); }

  /* ---- hits ---- */
  A.shot = (ray, power, k = 1) => {
    const b = V(); for (const a of arms) if (a.st === 'wrap' && !a.cut && a.freeze <= 0 && !a.ship.down) { b.copy(a.ship.boiler).applyMatrix4(a.ship.g.matrixWorld); const o = ray.ray.closestPointToPoint(b, V()); if (o.distanceTo(b) < 4.6 && o.distanceTo(ray.ray.origin) <= ray.far + 1) { boil(a, 6.5 * k); lastHit = a; W.sparks(o, 6, 1.1); if (Math.random() < .3) W.steam(b, 2, .8); return { heat: 6, vent: 'boiler', p: o }; } }
    const i = ray.intersectObjects(A.live(), false)[0]; if (!i) return null; const h = m.shoot(ray, wreck, power), p = i.point, a = armOf(i.object.part.j); if (!h) return null;
    if (a) { if (a.freeze > 0 || A.mode === 'frozen') return { heat: 0, p }; const n = (/lie|wrap/.test(a.st) ? 2.6 : 1.7) * k; lastHit = a; boil(a, n); return { heat: n, vent: 'arm', p }; }
    let best = 0, id = ''; for (const v of A.vents) if (v.id !== 'arm' && v.id !== 'boiler' && A.alive(v.j) && A.world(v).distanceTo(p) < 8) { best = 1; id = v.id; } const n = (best || .3) * 1.5 * k; if (A.mode !== 'frozen') chill(n); return { heat: n, vent: id, p };
  };
  A.strike = (t, power = 1) => {
    if (t.part === 'weak') { t.hp = 0; const p = A.world(t), a = armOf(t.j); W.sparks(p, 40, 1.6); W.sound('crash', p, 1); W.steam(p, 8, 1); if (A.mode === 'frozen') A.freeze = Math.min(FREEZE, A.freeze + 12); else { for (const q of arms) if (q.freeze > 0) q.freeze = Math.min(ICE + 6, q.freeze + 9); if (a) boil(a, 40); else chill(25); } A.hook('weak'); return true; }
    t.hp -= power; const p = A.world(t); W.sparks(p, 34, 1.5); W.sound('clang', p, 1.2); W.sound('crash', p, .7); W.quake(p, .7); for (let i = 0; i < 5; i++) wreck.shard(p, rnd(.7, 1.5), '#8d979b', V(rnd(-1, 1), .6, rnd(-1, 1)).normalize(), 22); if (t.hp > 0) return false; t.hp = 0; off(t); return true;
  };
  function off(t) {
    const p = A.world(t); W.sound('groan', p, 1.3); W.sound('crash', p, 1.2);
    if (t.part === 'heart') { A.parts.heart = 1; W.sparks(p, 90, 2.4, .6); W.steam(p, 14, 1.8); A.hook('broken', 'heart'); return; }
    if (t.part === 'arms') { const a = arms[+t.id[3]]; a.cut = true; a.freeze = 0; a.ship.want = 0; const r = A.loosen(a.js[1], { dir: a.d, speed: 1.5, mass: 160, shrink: .8 }); if (r) { r.float = true; r.slab = true; } A.cut++; const left = NEED - A.cut; if (left > 0) A.hook('piece', 'arms', left); else if (left === 0) { A.parts.arms = 1; A.anger++; A.phase = 'eyes'; A.shakeT = 7; A.targets.forEach(q => { if (q.part === 'eyes') q.shut = false; }); W.sound('roar', chest(), 1.6); A.hook('broken', 'arms'); } return; }
    if (t.part === 'eyes') { if (Player.at && Player.at.j === t.j) Player.shift(t.j.parent); const e = V(0, 0, 1).transformDirection(t.j.g.matrixWorld); A.loosen(t.j, { dir: e, speed: 11, mass: 40, spin: 1 }); const left = A.targets.filter(q => q.part === 'eyes' && q.hp > 0).length; if (left) A.hook('piece', 'eyes', left); else { A.parts.eyes = 1; A.anger++; A.hook('broken', 'eyes'); rise(); } return; }
    if (Player.at && Player.at.j === t.j) Player.shift(J.torso); A.loosen(anchor, { dir: fwd(A.yaw.x + A.twist.x), speed: 7, mass: 260, spin: .4 }); A.parts.anchor = 1; A.anger++; opened(); A.hook('broken', 'anchor');
  }
  function rise() { A.phase = 'rise'; A.pending = false; A.freeze = 0; A.body = 10; A.mode = 'rise'; A.clock = 0; A.toldAt = 0; A.hold = .04; A.shake = 0; A.go.set(0, 0, 0); for (const a of arms) if (!a.cut) { a.freeze = 0; a.pend = false; a.heat = 0; a.ship.want = 0; A.targets[a.i].shut = true; mode(a, 'back'); } W.sound('roar', chest(), 1.8); }
  function opened() { if (core) return; core = new T.Mesh(new T.IcosahedronGeometry(3.6, 1), new T.MeshBasicMaterial({ color: '#ff9a2a' })); core.position.set(0, 16, 9.6); core.raycast = () => {}; J.torso.g.add(core); }
  A.finale = () => { A.phase = 'heart'; A.mode = 'heart'; A.freeze = 0; A.pending = false; A.body = 100; A.clock = 0; A.toldAt = 0; A.shake = 0; A.h0 = null; opened(); for (const t of A.targets) if (t.hp > 0) t.shut = true; A.targets.push({ id: 'heart', part: 'heart', j: J.torso, at: V(0, 16, 10.5), hp: 4, wide: 6 }); W.sound('roar', chest(), 1.7); A.hook('foundry'); };
  A.inside = P => { const t = A.targets.find(t => t.id === 'heart'); return !!(t && t.hp > 0 && A.world(t).distanceTo(P.mid()) < 22); };
  const crash = A.collapse; A.collapse = () => { for (const a of arms) if (!a.cut) { const r = A.loosen(a.js[0], { dir: a.d, speed: 3, mass: 160, shrink: .7 }); if (r) r.float = true; } for (let i = 0; i < 7; i++) W.splash(V(A.x.x, 0, A.z.x).addScaledVector(fwd(A.yaw.x), -i * 11).add(V(rnd(-16, 16), 0, rnd(-16, 16))), 2); if (core) core.visible = false; crash(); };

  /* ---- body ---- */
  function place(dt, snap) {
    idle += dt; const kr = ease(A.fold), k = 1 - kr, w = W.time * 4, sh = A.shake, L = A.foot.L, R = A.foot.R, still1 = A.mode === 'frozen' || arms.some(a => a.freeze > 0) ? 0 : 1; A.bob = mix(A.bob === undefined ? 1 : A.bob, still1, Math.min(1, dt * 2)); m.root.position.set(0, 0, 0); m.root.quaternion.identity();
    if (A.mode !== 'frozen') {
      const up = L.t < 1 ? R : R.t < 1 ? L : null, o = up === L ? R : L; let mx = (L.p.x + R.p.x) / 2, mz = (L.p.z + R.p.z) / 2; if (up) { mx = mix(up.p.x, o.p.x, .35); mz = mix(up.p.z, o.p.z, .35); }
      spring(A.x, mx, 2.3, .8, dt); spring(A.z, mz, 2.3, .8, dt); spring(A.y, A.crouch - (up ? 3 : 0), 2.8, .7, dt); spring(A.yaw, A.yaw.x + wrap(L.yaw + wrap(R.yaw - L.yaw) / 2 - A.yaw.x), 2.4, .9, dt); spring(A.lean, A.leanTo, 2.7, .65, dt); spring(A.roll, 0, 2.3, .4, dt); spring(A.twist, A.twistTo, 2.4, .7, dt); spring(A.sea, A.phase === 'arms' ? 0 : -20, .75, .8, dt);
    }
    m.update({ t: A.fold, heat: clamp((A.phase === 'arms' ? .3 : A.body / 100), 0, 1) * .75, time: idle }); const th = A.fall, base = V(A.x.x, BED, A.z.x), bob = Math.sin(W.time * .8) * .5 * A.bob * kr, y = mix(A.y.x, 18 + A.sea.x + bob, kr) + Math.abs(Math.sin(w * 1.5)) * .5 * sh, bp = V(A.x.x + Math.sin(w) * 1.4 * sh, y, A.z.x);
    const tip = qb.setFromAxisAngle(V(Math.cos(A.yaw.x), 0, -Math.sin(A.yaw.x)), -th).clone(); if (th) bp.sub(base).applyQuaternion(tip).add(base); m.body.position.copy(bp); m.body.quaternion.setFromEuler(e0.set(Math.sin(W.time * .6) * .008 * A.bob * kr, A.yaw.x, Math.sin(w) * .05 * sh * kr, 'YXZ')); if (th) m.body.quaternion.premultiply(tip);
    J.torso.g.quaternion.multiply(q0.setFromEuler(e0.set(A.lean.x * k, (A.twist.x + Math.sin(w * .8) * .1 * sh) * k, Math.sin(w) * .06 * sh * k, 'YXZ'))); if (k > .5) J.head.g.quaternion.multiply(q1.setFromEuler(e0.set(-A.lean.x * .5 + A.look.y, A.look.x, 0, 'YXZ'))); m.root.updateMatrixWorld(true);
    if (k > .55) { const g = ease((k - .55) / .45), fr = fwd(A.yaw.x); for (const F of [L, R]) { const n = F.s > 0 ? 'L' : 'R', f = F.p.clone(); if (th) f.sub(base).applyQuaternion(tip).add(base); const kn = fwd(F.yaw); reach(J['thigh' + n], J['shin' + n], L1, L2, f, kn, kn, g); }
      for (const [n, s, wt, hand] of [['R', -1, A.wR, A.handR], ['L', 1, A.wL, A.handL]]) if (wt > .01) { const back = fr.clone().multiplyScalar(-.6).add(V(Math.cos(A.yaw.x) * s, .3, -Math.sin(A.yaw.x) * s)); reach(J['arm' + n], J['fore' + n], U1, U2, hand, back, fr, ease(wt) * g); } }
    m.root.updateMatrixWorld(true); for (const a of arms) arm(a, dt, snap); for (const a of arms) if (!a.cut) J['root' + a.i].g.updateMatrixWorld(true); tint(); A.moveKin(dt);
  }
  const HOTC = new T.Color('#ff4a12'), ICEC = new T.Color('#ff8a3a'); function tint() { for (const a of arms) { const h = a.cut ? 0 : a.freeze > 0 ? .35 + .3 * a.freeze / ICE : Math.pow(a.heat / 100, 1.6) * .75, c = a.freeze > 0 ? ICEC : HOTC; for (const q of a.mats) { q.emissive.copy(c); q.emissiveIntensity = h; } } }
  function aims() { const L = []; for (const a of arms) if (!a.cut && a.freeze <= 0 && (/rear|slam|lie|wrap/.test(a.st) || a.pend)) { const v = A.all.arms[a.i]; v.w = a.st === 'lie' ? -.2 : a.st === 'wrap' ? 0 : -.05; L.push(v); if (a.st === 'wrap' && !a.ship.down) L.push(A.all.boil[a.i]); } if (A.phase === 'eyes') for (const v of A.all.eyes) if (A.alive(v.j)) { v.w = .1; L.push(v); } if (A.phase === 'stand') L.push(...A.all.chest); A.vents = L; }

  A.save = () => ({ cut: arms.filter(a => a.cut).map(a => a.i), eyes: A.targets.filter(t => t.part === 'eyes' && t.hp <= 0).map(t => t.id), parts: { ...A.parts }, anger: A.anger, last: A.isDone() });
  A.restore = s => { A.spawn(); for (const i of s.cut) { const a = arms[i]; a.cut = true; a.js[1].off = true; a.js[1].g.visible = false; A.targets[i].hp = 0; } A.cut = s.cut.length; for (const t of A.targets) if (s.eyes.includes(t.id)) { t.hp = 0; t.j.off = true; t.j.g.visible = false; } Object.assign(A.parts, s.parts); A.anger = s.anger; if (A.parts.arms) { A.phase = 'eyes'; A.sea.x = -20; for (const t of A.targets) if (t.part === 'eyes') t.shut = false; } if (A.parts.eyes) { A.phase = 'stand'; A.fold = 0; A.targets.find(t => t.id === 'anchor').shut = false; } if (s.last) { const t = A.targets.find(t => t.id === 'anchor'); t.hp = 0; anchor.off = true; anchor.g.visible = false; A.finale(); } A.stale(); place(.001, true); for (const k of A.kin()) k.first = true; };

  A.step = (dt, P) => {
    if (A.mode === 'off') { wreck.step(dt); return; }
    const a0 = wrap(Math.atan2(P.x - A.x.x, P.z - A.z.x) - A.yaw.x - A.twist.x); if (A.mode !== 'frozen') { A.look.x += (clamp(a0, -.9, .9) - A.look.x) * Math.min(1, dt * 1.6); A.look.y += (clamp((60 - P.y) / Math.max(24, Math.hypot(P.x - A.x.x, P.z - A.z.x)) * .5, -.2, .7) - A.look.y) * Math.min(1, dt * 1.6); }
    if (A.mode === 'frozen') { A.freeze -= dt; A.body = 30 + 70 * Math.max(0, A.freeze / FREEZE); if (Math.random() < dt * 4) W.steam(chest().add(V(rnd(-14, 14), rnd(-12, 18), rnd(-14, 14))), 1, 1.3); if (A.freeze < 3 && Math.random() < dt * 5) W.sound('groan', chest(), .6); if (A.freeze <= 0) wake(); }
    else if (A.mode === 'rise') { A.clock += dt; if (A.clock > .6) A.fold = Math.max(0, A.fold - dt / 8.5); if (Math.random() < dt * 30) W.foam(V(rnd(-26, 26), 0, rnd(-26, 26)), 2.4); if (Math.random() < dt * 5) { W.sound(Math.random() < .5 ? 'clang' : 'groan', chest(), .8); W.quake(A.pos(), .35); } if (A.fold <= 0) { A.phase = 'stand'; A.targets.find(t => t.id === 'anchor').shut = false; W.sound('roar', chest(), 1.8); W.splash(V(), 1.8); A.shakeT = 7; set('idle', 3.5); A.hook('stood'); } }
    else if (A.mode === 'heart') { A.clock += dt; A.twistTo = Math.sin(W.time * 1.1) * .22 * (A.fall ? 0 : 1); A.wL = Math.max(0, A.wL - dt); A.wR = Math.max(0, A.wR - dt); if (!A.parts.heart) { A.crouch = STAND - 21; A.leanTo = .3; if (Math.random() < dt * 9) W.sparks(core.getWorldPosition(V()), 4, 1.2); if (Math.hypot(A.x.x, A.z.x) > 5) to(V(), A.foot.L.yaw); } else { A.dying = (A.dying || 0) + dt; A.leanTo = -.15; if (A.dying > 3.8) { A.fv += (.06 + Math.sin(A.fall) * .55) * dt; A.fall += A.fv * dt; } } }
    if (A.parts.heart !== 1) A.dying = 0;
    { const P0 = me(), r = Math.hypot(P0.x, P0.z); A.swimT = Player.wet && Player.mode !== 'on' && kraken() && A.mode === 'idle' && r < 40 ? (A.swimT || 0) + dt : 0; if (A.swimT > 5) { A.swimT = 0; W.splash(V(P0.x, 0, P0.z), 1); const s = W.ships.filter(q => !q.down).sort((a, b) => a.g.position.distanceTo(P0) - b.g.position.distanceTo(P0))[0], d = (s ? s.g.position.clone().sub(P0) : P0.clone()).setY(0).normalize(); A.hook('lash', d.multiplyScalar(1.5), 8); Player.p.y = Math.max(Player.p.y, 0); Player.v.y = 24; A.hook('hint', 'It threw you out of the water. Get back on a ship'); } }
    feet(dt); if (A.phase === 'arms') A.clock += dt; if (A.phase === 'eyes' && A.mode === 'idle') A.clock += dt; if (A.phase === 'stand' && A.mode !== 'frozen') stand(dt, P);
    if (A.pending) { A.boiling += dt; A.body = 100; if (A.phase === 'eyes' && A.mode === 'idle' && A.boiling > .8) freeze('sea'); else if (A.phase === 'stand') { if (A.mode === 'swing' && done === 2 && A.t < 3) freeze('hook'); else if (A.mode === 'idle' && down()) { A.t = Math.min(A.t, .3); if (A.boiling > 9) freeze('tall'); } } } else if (A.mode !== 'frozen') A.body = Math.max(0, A.body - dt * (A.phase === 'eyes' ? 1.1 : 1.3));
    const body = Player.mode === 'on' && Player.at && !armOf(Player.at.j); if (A.mode === 'idle' && body) { A.shakeT -= dt; if (A.shakeT < 0) { if (A.shakeT < -2.2) A.shakeT = rnd(3.6, 5.4) * slow(); else if (!A.warned) { A.warned = true; W.sound('roar', chest(), 1); A.hook('shake'); } } else A.warned = false; } else A.shakeT = Math.max(A.shakeT, 2.4); if (A.mode !== 'frozen') { A.hold += ((A.mode === 'rise' ? .04 : 1) - A.hold) * Math.min(1, dt * .8); A.shake += ((A.shakeT < 0 && A.mode === 'idle' ? .8 + A.anger * .12 : 0) - A.shake) * Math.min(1, dt * 5); }
    if (A.mode !== 'frozen') for (const a of arms) armThink(a, dt); if (A.mode !== 'frozen' && A.mode !== 'rise') { direct(dt, P); ink(dt, P); }
    Fight.step(dt); place(dt); aims(); const f = focus(); A.heat = A.phase === 'arms' ? f ? f.heat : 0 : f && f.freeze > 0 && A.mode !== 'frozen' ? f.heat : A.body;
    if (Player.mode === 'on' && Player.surf && Player.surf.y < -.6 && A.mode !== 'rise') { Player.letGo(V(A.x.x, 0, A.z.x).sub(Player.p).setY(0).normalize().multiplyScalar(-9).add(V(0, 7, 0))); Player.no = .8; }
    wreck.step(dt); for (const r of W.bodies) if (r.arm && W.time > r.arm) { r.arm = 0; r.body.collisionFilterMask = 7; }
  };
  return A;
})();

/* Giant Hunts: parts you keep. Break one off a giant and a small copy of it can go on your mech's back in later hunts. */
const Loot = (() => {
  const L = {
    boom: { giant: 'crucible', part: 'boom', name: 'Crane hook', does: 'cable reaches further and reels faster', k: { reach: 1.3, reel: 1.35 }, j: ['boom'], turn: [0, 0, 0] },
    chimneys: { giant: 'crucible', part: 'chimneys', name: 'Chimneys', does: 'you cool down faster', k: { cool: 1.4 }, j: ['stack0'], turn: [0, 0, 0], two: true },
    furnace: { giant: 'crucible', part: 'doors', name: 'Furnace door', does: 'tougher hull, and burns hurt less', k: { hull: 1.25, burn: .5 }, j: ['door1'], turn: [0, Math.PI, 0] },
    mast: { giant: 'keel', part: 'tower', name: 'Radar mast', does: 'your shots heat it faster', k: { shot: 1.3 }, j: ['island'], turn: [0, 0, 0] },
    jet: { giant: 'keel', part: 'pads', name: 'Jet', does: 'you jump further and fall slowly', k: { jump: 1.2, fall: .6 }, j: ['jet'], turn: [-Math.PI / 2, 0, 0] },
    plate: { giant: 'keel', part: 'doors', name: 'Chest plate', does: 'your slams hit harder', k: { slam: 2 }, j: ['bay1'], turn: [0, Math.PI, 0] },
    tip: { giant: 'grapnel', part: 'arms', name: 'Tentacle tip', does: 'shaking heats you up far less', k: { grip: .4 }, j: ['ten06'], turn: [0, 0, 0], two: true },
    lamp: { giant: 'grapnel', part: 'eyes', name: 'Kraken eye', does: 'climbing heats you up less', k: { cost: .55 }, j: ['eye1'], turn: [0, Math.PI, 0] },
    anchor: { giant: 'grapnel', part: 'anchor', name: 'Anchor', does: 'you swing much harder on the cable', k: { swing: 1.8, reel: 1.25 }, j: ['torso'], only: 'steel', turn: [0, Math.PI, 0] } };
  const made = {}, A = { L, on: null };
  const make = id => { // a merged copy, centred, one metre across its longest side
    if (made[id]) return made[id]; const q = L[id], m = Mechs.buildMech(q.giant), g = new T.Group(), b = new T.Box3(), src = q.j[0] === 'jet' ? m.parked[0].children : m.named[q.j[0]].g.children.filter(o => o.isMesh && o.part && (!q.only || o.material === m.mats[q.only])); for (const o of src) { if (!o.isMesh) continue; const n = o.geometry.clone(); n.computeBoundingBox(); b.union(n.boundingBox); const c = new T.Mesh(n, o.material); c.castShadow = true; g.add(c); }
    const c = b.getCenter(V()), s = b.getSize(V()); for (const o of g.children) o.position.copy(c).negate(); g.userData.s = 1 / Math.max(s.x, s.y, s.z); g.userData.d = Math.min(s.x, s.z) * g.userData.s; W0.toss(m.root); return made[id] = g; }, W0 = World;
  A.wear = (rig, h, k) => { const q = L[A.on]; if (!q) return; for (const n in q.k) k[n] *= q.k[n]; const j = rig.named.torso, b = new T.Box3(); if (!j) return; j.g.children.forEach(o => { if (o.isMesh && o.part) { o.geometry.computeBoundingBox(); b.union(o.geometry.boundingBox); } }); if (b.isEmpty()) return; const src = make(A.on);
    for (const s of q.two ? [1, -1] : [0]) { const g = new T.Group(), c = src.clone(true), z = h * (q.two ? .42 : .46) * src.userData.s; c.scale.setScalar(z); c.rotation.set(...q.turn); g.add(c); g.position.set(s * h * .09, b.max.y * .72 + b.min.y * .28, b.min.z - h * .035); g.traverse(o => { o.raycast = () => {}; }); j.g.add(g); } };
  A.of = (giant, part) => Object.keys(L).find(id => L[id].giant === giant && L[id].part === part);
  return A;
})();

/* Giant Hunts: the HUD, buttons and first screen. All of it lives inside the mode's own div. */
const UI = (() => {
  const R = HOST.root('hunt'), P = '#mode-hunt '; R.innerHTML = `<style>
${P}{--paper:#fff4e4;--heat:#ff7a2f;--hot2:#ffd23f;--act:#ff5b45;--ice:#8fdcec;--sl:env(safe-area-inset-left,0px);--sr:env(safe-area-inset-right,0px);--st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);color:var(--paper);font:400 16px/1.4 Saira,system-ui,sans-serif;touch-action:none}
${P}[hidden]{display:none!important}${P}button{color:inherit;min-height:0}
${P}.hm{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;padding:calc(16px + var(--st)) calc(20px + var(--sr)) calc(18px + var(--sb)) calc(20px + var(--sl));background:linear-gradient(transparent 25%,rgba(28,32,35,.9) 72%)}
${P}.hm h2{font:800 clamp(38px,8vw,76px)/.92 "Saira Condensed",Saira,system-ui,sans-serif;text-wrap:balance;margin:0}${P}.hm p{margin:0;max-width:56ch}
${P}.hr{display:flex;gap:10px;flex-wrap:wrap;align-items:center}${P}.hr button{padding:0 26px;min-height:54px}${P}.hr .hb{background:rgba(255,244,228,.16);border-radius:6px;font-size:16px}
${P}#h-giants{display:flex;gap:8px;overflow-x:auto;flex:none}${P}#h-giants button{padding:9px 14px;background:rgba(28,32,35,.72);border-radius:6px;text-align:left;font-size:17px;flex:none}${P}#h-giants small{display:block;font:400 14px/1.3 Saira,system-ui,sans-serif;opacity:.8}${P}#h-giants [aria-pressed=true],${P}#h-grid [aria-pressed=true]{background:var(--paper);color:#1c2023}
${P}#h-giants .loot{border-left:4px solid var(--hot2)}${P}#h-grid{display:flex;gap:8px;overflow-x:auto;padding:4px;margin:0 -4px;scrollbar-width:thin;scrollbar-color:var(--heat) transparent;touch-action:pan-x;flex:none}
${P}#h-grid button{flex:0 0 92px;background:rgba(28,32,35,.72);border-radius:6px;padding:6px 6px 8px;display:grid;justify-items:center;gap:4px;font-size:15px}${P}#h-grid img{border-radius:4px;object-fit:cover;display:block}${P}#h-grid small{font:400 14px/1 Saira,system-ui,sans-serif;opacity:.75}
${P}#h-trait{font-weight:600;color:var(--hot2)}
${P}#h-hud,${P}#h-marks{position:absolute;inset:0;pointer-events:none}
${P}#h-boss{position:absolute;top:calc(12px + var(--st));left:50%;transform:translateX(-50%);width:min(460px,52vw)}
${P}.hl{display:flex;justify-content:space-between;font:800 20px/1 "Saira Condensed",Saira,system-ui,sans-serif;margin-bottom:5px;text-shadow:0 1px 3px #1c2023,0 0 8px #1c2023}
${P}.hbar{height:12px;background:rgba(28,32,35,.78);border-radius:3px;overflow:hidden}${P}.hbar i{display:block;height:100%;background:linear-gradient(90deg,var(--heat),var(--hot2));transform-origin:0 50%}${P}.ice .hbar i{background:var(--ice)}
${P}#h-chips{display:flex;gap:6px;margin-top:7px;flex-wrap:wrap}${P}#h-chips span{background:rgba(28,32,35,.78);font-size:14px;line-height:1;padding:6px 8px;border-radius:3px}${P}#h-chips .gone{text-decoration:line-through;opacity:.55}${P}#h-chips .crack{background:#8fdcec;color:#1c2023}
${P}#h-me{position:absolute;left:calc(16px + var(--sl));top:calc(12px + var(--st));width:min(190px,19vw);display:grid;gap:4px;font-size:14px;font-weight:600;text-shadow:0 1px 3px #1c2023,0 0 8px #1c2023}${P}#h-hullbar i{background:var(--paper)}${P}#h-heatbar.hot{outline:2px solid var(--act)}
${P}#h-say{position:absolute;left:50%;top:25%;transform:translateX(-50%);width:max-content;max-width:min(88vw,520px);text-align:center;font:600 18px/1.25 Saira,system-ui,sans-serif;background:rgba(28,32,35,.84);padding:9px 15px;border-radius:5px;opacity:0;transition:opacity .2s;pointer-events:none}${P}#h-say.on{opacity:1}${P}#h-say:empty{display:none}
${P}#h-marks i,${P}#h-lock,${P}#h-hook{position:absolute;left:0;top:0;display:none;pointer-events:none}${P}#h-marks i:before{content:"";position:absolute;width:15px;height:15px;margin:-8px;border:3px solid var(--hot2);transform:rotate(45deg);box-shadow:0 0 0 2px rgba(28,32,35,.7)}${P}#h-marks .near:before{background:var(--act);width:24px;height:24px;margin:-13px}${P}#h-marks .weak:before{border-color:#fff;background:var(--heat)}
${P}#h-lock:before{content:"";position:absolute;width:30px;height:30px;margin:-15px;border:2px solid var(--paper);border-radius:50%;opacity:.8}${P}#h-lock.on:before{border-color:var(--hot2);width:22px;height:22px;margin:-11px;opacity:1}
${P}#h-hook:before{content:"";position:absolute;width:10px;height:10px;margin:-5px;background:var(--ice);border-radius:50%;box-shadow:0 0 0 3px rgba(28,32,35,.6)}${P}#h-hook.leg:before{background:var(--hot2)}
${P}#h-flash{position:absolute;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 120px 30px #ff3a1c}
${P}.pads{display:none}${P}.t .pads{display:block}${P}.pads button{position:absolute;pointer-events:auto;touch-action:none;border-radius:50%;background:rgba(28,32,35,.62);border:2px solid rgba(255,244,228,.5);display:grid;place-items:center;width:66px;height:66px;font-size:15px;padding:0}${P}.pads .down{background:rgba(255,244,228,.4)}${P}.pads .dim{opacity:.35}
${P}#h-bFire{width:84px;height:84px;right:calc(20px + var(--sr));bottom:calc(24px + var(--sb));background:rgba(255,91,69,.75)}${P}#h-bJump{right:calc(114px + var(--sr));bottom:calc(16px + var(--sb))}${P}#h-bSlam{right:calc(104px + var(--sr));bottom:calc(92px + var(--sb))}${P}#h-bCable{right:calc(24px + var(--sr));bottom:calc(120px + var(--sb))}${P}#h-bDodge{right:calc(188px + var(--sr));bottom:calc(26px + var(--sb))}${P}#h-bSlam.go{background:var(--hot2);color:#1c2023;border-color:#fff}${P}#h-bCable.go{border-color:var(--ice)}
${P}#h-pauseB{position:absolute;right:calc(14px + var(--sr));top:calc(10px + var(--st));pointer-events:auto;background:rgba(28,32,35,.7);width:46px;height:46px;border-radius:6px;padding:0}${P}#h-pauseB:before{content:"";display:block;margin:auto;width:14px;height:16px;border:solid var(--paper);border-width:0 4px}
${P}#h-stick{position:absolute;display:none;width:0;height:0;pointer-events:none}${P}#h-stick:before{content:"";position:absolute;width:116px;height:116px;margin:-58px;border-radius:50%;border:2px solid rgba(255,244,228,.5);background:rgba(28,32,35,.25)}${P}#h-knob{position:absolute;width:52px;height:52px;margin:-26px;border-radius:50%;background:rgba(255,244,228,.75)}
${P}#h-skip{position:absolute;right:calc(20px + var(--sr));bottom:calc(20px + var(--sb));background:rgba(28,32,35,.8);padding:0 24px;min-height:50px;border-radius:6px}
${P}#h-replay{position:absolute;inset:0;pointer-events:none;border:solid #101214;border-width:7vh 0}${P}#h-replay button{pointer-events:auto}
@media (max-aspect-ratio:1/1){${P}#h-boss{top:calc(94px + var(--st));width:calc(100vw - 32px)}${P}#h-bDodge{right:calc(102px + var(--sr));bottom:calc(168px + var(--sb))}${P}#h-me{width:44vw}${P}#h-say{top:27%}${P}#h-giants{flex-wrap:wrap;overflow:visible}${P}#h-giants button{padding:9px 11px}${P}#h-giants .loot small{display:none}}
@media (max-aspect-ratio:1/1) and (max-height:740px){${P}.hm .long{display:none}${P}.hm{gap:9px}}
@media (max-height:480px){${P}.hm{gap:7px;padding-top:8px;padding-bottom:10px}${P}.hm h2{font-size:32px}${P}#h-grid img{width:42px;height:42px}${P}#h-grid button{flex-basis:80px;gap:2px;padding:4px}${P}.hr button{min-height:46px}${P}#h-say{font-size:16px;top:27%}${P}.hm .long{display:none}${P}#h-giants button{padding:6px 12px}}
</style><div id="h-flash"></div>
<div id="h-hud" hidden><div id="h-marks"></div><i id="h-lock"></i><i id="h-hook"></i>
<div id="h-me"><span>Hull</span><div class="hbar" id="h-hullbar"><i id="h-hull"></i></div><span>Your heat</span><div class="hbar" id="h-heatbar"><i id="h-heat"></i></div></div>
<div id="h-boss"><div class="hl"><span id="h-name"></span><span id="h-state"></span></div><div class="hbar"><i id="h-gheat"></i></div><div id="h-chips"></div></div>
<div id="h-stick"><div id="h-knob"></div></div>
<div class="pads"><button id="h-bFire" type="button">Fire</button><button id="h-bJump" type="button">Jump</button><button id="h-bSlam" type="button">Slam</button><button id="h-bDodge" type="button">Dodge</button><button id="h-bCable" type="button">Cable</button></div>
<button id="h-pauseB" type="button" aria-label="Pause"></button></div>
<div id="h-say" role="status"></div>
<div id="h-replay" hidden><button id="h-skip" type="button">Skip</button></div>
<div id="h-menu" class="hm" hidden><h2>Giant hunts</h2><p class="long">Overheat it, climb it while it is frozen, and break it apart. Pick your mech.</p><div id="h-giants"></div><div id="h-grid"></div><p id="h-trait"></p><div class="hr"><button class="hot" id="h-go" type="button">Start the hunt</button><button class="hb" id="h-leave" type="button">Main menu</button></div></div>`;
  return { root: R, $: id => R.querySelector('#h-' + id) };
})();

/* Giant Hunts: camera, controls, the HUD and the order things happen in. */
const HUNT = (() => {
  const W = World, U = Player, $ = UI.$, H = {}, cam = W.cam, box = HOST.store.hunt = HOST.store.hunt || {}, store = { get: k => box[k], set: (k, v) => { box[k] = v; HOST.save(); } }, off = new AbortController(), L = (el, ev, f) => el.addEventListener(ev, f, { signal: off.signal });
  const SMALL = 'awl rivet chisel burnish flint vise cinder shear rasp spindle tongs temper quench grout updraft billet hydrant ingot brazier thresher mattock contrail coil maul piston ricket flux bodkin soffit suture mangle tackle clamp grader gimlet hopper shackle rampart bugle kiln'.split(' ').filter(id => Mechs.SPECS.find ? Mechs.SPECS.find(s => s.id === id) : Mechs.SPECS[id]).sort((a, b) => Mechs.SPECS.find ? 0 : Mechs.SPECS[a].height - Mechs.SPECS[b].height), PARTS = () => Giant.PARTS;
  let touch = HOST.touch(); const still = () => HOST.calm || !HOST.settings.shake; let calm = still(); const pads = on => { touch = on; UI.root.classList.toggle('t', on); $('hud').classList.toggle('t', on); }; pads(touch);
  const view = { yaw: 0, pitch: .1, dist: 20, idle: 9, at: V(), up: 0, pull: 0, fov: 55 }, I = H.input = { x: 0, y: 0, fire: false, jump: false, slam: false, dash: false, drive: false, cable: false }; let save = null, runT = -1, finaleT = -1, clock = 0, lock = null, lockT = 0, deadT = 0, winT = -1, heartHit = 0;
  H.state = 'menu'; H.view = view;

  /* ---- words ---- */
  let sayT = 0, sayRank = 0; const say = H.say = (t, s = 4, rank = 1) => { if (sayT > 0 && rank < sayRank) return; $('say').textContent = t; $('say').classList.add('on'); sayT = s; sayRank = rank; };
  const told = {}, once = (k, t, s = 6, r = 2) => { if (told[k]) return; told[k] = 1; say(t, s, r); };
  const WAY = p => Giant.WAY[p] || 'It is frozen. Climb it';

  /* ---- what the giant tells the game ---- */
  const floor = () => U.mode === 'ground' || U.mode === 'air' && U.p.y - W.ground(U.p.x, U.p.z) < 1.5, away = p => { const d = Math.hypot(U.p.x - p.x, U.p.z - p.z) || 1; return { d, x: (U.p.x - p.x) / d, z: (U.p.z - p.z) / d }; };
  const knock = (a, s, up) => { if (U.mode === 'on') return; U.v.set(a.x * s, up, a.z * s); U.mode = 'air'; U.p.y += .3; U.no = .4; };
  const on = {
    riding: () => U.mode === 'on',
    step: (p, st) => { if (H.state !== 'play') return; const a = away(p), low = U.p.y < p.y + 14; if (U.mode !== 'on' && low && a.d < (st ? 11 : 8)) { if (U.hurt(st ? 45 : 28, 'foot')) knock(a, 24, 13); } else if (st && floor() && a.d < 34) { if (U.hurt(16, 'shock')) knock(a, 12, 11); } },
    warn: k => { if (H.state !== 'play' || U.mode === 'on') return; once(k, Giant.TEXT.warn[k], 4, 2); },
    dry: () => say('No water left there. It stays hot', 4, 2), stuck: () => say('Its foot is stuck in the pit. Heat it up now', 5, 3),
    claw: p => { const a = away(p); if (U.mode !== 'on' && a.d < 12 && U.p.y < 14) { if (U.hurt(36, 'claw')) knock(a, 26, 14); } },
    pour: () => 0, swat: () => once('swat', 'Its free hand is coming down on you. Get out of the shadow', 4, 5), dent: () => say('It hit itself. Slam the weak spot', 4, 5), weak: () => say('It stays frozen longer, and your heat is gone', 3, 5), blast: () => once('blast', 'Steam throws you up. Use the cable to catch yourself', 5, 4),
    cracked: () => { say('Cold water on hot iron. Every part breaks in one slam now', 5, 7); chips(); }, wetcold: () => say('It was not hot enough to crack', 3, 4), tie: both => say(both ? 'Both legs are tied. Wait for its next step' : 'One leg tied. Cable the other leg too', 5, 6), snap: () => say('No room to fall that way. The cable snapped', 4, 6), trip: () => { say('It is going over. Get out from under it', 5, 8); view.pull = calm ? 0 : 3; },
    slammed: kin => { if (U.mode === 'on') return; for (const k of kin) if (/torso|head|arm|fore|pelvis/.test(k.j.name) && W.ballBox(U.mid(), 5, k.b.position, k.b.quaternion, k.h)) { if (U.hurt(70, 'crush')) { const a = away(k.b.position); knock(a, 30, 14); } break; } }, shake: () => { if (U.mode === 'on') say('It is about to shake. Get on top of something flat, or hold still', 3, 3); },
    over: () => say('It is overheating. Stay close', 3, 3),
    freeze: pose => { say(WAY(pose), 6, 4); view.pull = calm ? 0 : 2.2; }, wake: () => say(U.mode === 'on' ? 'It is waking up. Hold on' : 'It is awake again', 3, 4),
    piece: (p, left) => (p !== 'hatch' && (save = Giant.save()), say)(p === 'hatch' ? Giant.TEXT.hatch[left ? 0 : 1] : Giant.TEXT.piece ? Giant.TEXT.piece[p](left) : left + (left === 1 ? ' piece' : ' pieces') + ' to go on this part', 4, 4),
    broken: p => { const got = Loot.of(Giant.id, p); if (got) { const l = box.loot = box.loot || {}; if (!l[got]) { l[got] = 1; HOST.save(); fresh.push(Loot.L[got].name); } } if (p === 'heart') { runT = 9; say(Giant.TEXT.heart, 9, 9); return; } save = Giant.save(); if (Giant.isDone()) { finaleT = 3.4; say(Giant.keep ? Giant.TEXT.broken[p] : 'All three parts are gone. It is about to throw you off', 4, 8); } else { say(Giant.TEXT.broken[p], 5, 6); if (p === 'eyes') view.pull = calm ? 0 : 3; } chips(); },
    foundry: () => { save = Giant.save(); say(Giant.TEXT.last, 7, 7); chips(); }, bomb: (p, v, ink) => U.bomb(p, v, ink),
    enter: () => say('It is wading into a dock', 4, 3), inside: d => { if (d.state === 'open') say('It is in the dock. Slam the red switch by the gate', 7, 5); }, needDock: () => say('The water cools it. It has to be in a dry dock', 5, 3), needGate: () => say('The water cools it. Shut the gate to drain the dock', 5, 4),
    gate: (k, d) => { if (H.state !== 'play' && H.state !== 'replay') return; const t = { empty: 'Wait until it is in this dock', closing: 'The gate is going up', shut: 'Gate shut. The dock is draining', dry: 'The dock is dry. Now it can overheat', flood: 'Cold sea water, straight on to hot iron', broken: 'This gate is still broken. Use the other dock', busy: 'The gate is moving', ready: 'A gate is working again' }[k]; if (t && !(k === 'busy' && Giant.mode === 'frozen')) say(t, 4, k === 'dry' || k === 'empty' ? 5 : 3); }, kick: () => say('It kicked the gate down. The sea is coming in', 5, 6), stumble: () => { say('Its legs are tied. It caught itself on the quay', 4, 7); view.pull = calm ? 0 : 1.6; },
    hint: s => say(s, 4, 3), lash: (d, n) => { if (U.hurt(n, 'claw')) knock(d, 20, 14); }, armhot: () => say('That arm is boiling. It will freeze where it lands', 3, 4), armice: st => { say(st === 'wrap' ? 'That arm is frozen and the ship is safe. Run up it and break the joint' : 'That arm is frozen. Run up it and break the joint', 5, 5); view.pull = calm ? 0 : 1.4; }, armwake: r => say(r ? 'This arm is waking up. Hold on' : 'That arm is moving again', 3, 4), sunk: me => say(me ? 'This ship is going down. Get off it' : 'It pulled a ship under', 4, 5), stood: () => say('Its chest is the weak point now. Pull out the anchor', 6, 6),
    jet: () => 0, ride: () => say('Hold on. It flies home to its pad', 5, 6), jetdown: () => say('Jet down', 2, 3), sail: () => say('It is running for the gap in the harbour wall', 5, 7), ram: () => { if (U.mode === 'on') U.warm(12); say('It hit the boom. That will not hold for ever', 4, 6); }, crash: () => { if (U.mode === 'on') U.warm(20); say('The bow is off. Go in at the front and smash the reactor', 8, 9); view.pull = calm ? 0 : 2.4; }
  };
  const GIANTS = [Crucible, Keel, Grapnel]; for (const g of GIANTS) g.hook = (n, ...a) => on[n] ? on[n](...a) : 0;
  U.hook = (n, ...a) => {
    if (n === 'over') say(U.mode === 'on' ? 'Too hot to hold on' : 'Overheated. Cooling down', 2.5, 5); else if (n === 'grab') once('climb', Giant.mode === Giant.finalMode ? Giant.TEXT.climbLast : 'Climbing heats you up. Flat spots let you cool', 6, 3);
    else if (n === 'hurt') { flash = 1; if (a[0] === 'burn') once('burn', 'Molten metal. Get off it', 3, 4); else if (!calm) try { navigator.vibrate?.(40); } catch (e) {} } else if (n === 'stuck') say('No hold that way. Jump, or go sideways', 3, 3); else if (n === 'swim') once('swim', 'The sea cools you down. Jump out, or use the cable', 5, 3); else if (n === 'ink') say('Ink. It traps your heat', 2, 3); else if (n === 'dead') { deadT = 1.8; say('', 0, 9); } else if (n === 'struck') { view.kick = 1; if (a[0].part === 'heart') heartHit++; if (!a[1]) say(a[0].part === 'heart' ? a[0].hp + ' more hits' : 'Cracked. Hit it again', 2, 5); }
  };
  let flash = 0; const fresh = [];

  /* ---- flow ---- */
  const screen = s => { H.state = s; $('menu').hidden = s !== 'menu'; $('hud').hidden = s !== 'play'; $('replay').hidden = s !== 'replay'; I.fire = I.jump = I.slam = I.dash = I.drive = I.cable = false; I.x = I.y = 0; clear(); };
  const KEYS = [['WASD', 'Move or climb'], ['Mouse', 'Look, left button fires'], ['Space', 'Jump'], ['E', 'Slam'], ['Q', 'Hold for the cable'], ['Shift', 'Dodge, hold to drive']];
  const TOUCH = [['Left thumb', 'Move or climb'], ['Right thumb', 'Look around'], ['Fire', 'Hold to shoot'], ['Jump', 'Jump, or leap to the next hold'], ['Slam', 'Break a part or pull a switch'], ['Cable', 'Hold to reel in, let go to fly'], ['Dodge', 'Tap to dodge, hold to drive']];
  const pause = () => { if (H.state !== 'play') return; document.exitPointerLock?.(); screen('pause'); HOST.pause({ keys: touch ? TOUCH : KEYS, leaveLabel: 'Change mech', onResume: () => screen('play'), onRestart: () => H.start(false), onLeave: home }); };
  const ready = () => { for (const g of GIANTS) if (g !== Giant && g.rig) g.away(); W.load(Giant.arena); W.reset(); };
  const home = () => { save = null; sayT = 0; W.rec = null; ready(); U.unhook(); Giant.spawn(); Fight.spawn(); U.spawn(H.pick); U.p.set(0, -40, 0); if (H.lootRow) H.lootRow(); screen('menu'); };
  H.start = (fresh = true) => { if (fresh) { save = null; clock = 0; for (const k in told) delete told[k]; } W.audio(); ready(); const st = !fresh && U.stat; U.spawn(H.pick); if (st) U.stat = st; if (save) Giant.restore(save); else Giant.spawn(); Fight.spawn(); W.rec = null; $('name').textContent = Giant.name; runT = finaleT = winT = -1; heartHit = 0; view.yaw = 0; view.pitch = .1; view.idle = 9; view.pull = 0; view.at.copy(U.mid()); sayT = 0; screen('play'); chips(); if (fresh) say(Giant.TEXT.start, 8, 2); };
  const clockText = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  H.win = () => { U.stat.time = clock; const key = 'best-' + Giant.id, best = +store.get(key) || 0, first = !best || clock < best; if (first) store.set(key, +clock.toFixed(1)); const won = box.won = box.won || {}; won[Giant.id] = 1; HOST.save(); H.state = 'win'; $('replay').hidden = true; HOST.result({ title: Giant.name + ' is down', lead: [first && best ? 'Your best time yet.' : '', fresh.length ? 'New for your mech: ' + fresh.splice(0).map((n, i) => i ? n.toLowerCase() : n).join(', ').replace(/, ([^,]*)$/, ' and $1') + '. Put one on before the next hunt.' : ''].filter(Boolean).join(' '), stats: [[clockText(clock), 'Time'], [clockText(first ? clock : best), 'Best'], [U.stat.slams, 'Slams']], again: { label: 'Hunt again', run: () => H.start(true) }, more: { label: 'Change mech', run: home }, leave: { label: 'Main menu', run: () => HOST.exit() } }); };
  const lost = () => { H.state = 'dead'; $('hud').hidden = true; HOST.result({ title: 'Your mech is down', lead: 'The parts you already broke stay broken.', stats: [], again: { label: 'Try again', run: () => H.start(false) }, more: { label: 'Change mech', run: home }, leave: { label: 'Main menu', run: () => HOST.exit() } }); };
  const chips = () => { $('chips').innerHTML = Giant.mode === Giant.finalMode || Giant.isDone() ? '' : PARTS().map(([k, n]) => `<span class="${Giant.parts[k] ? 'gone' : Fight.cracked > 0 ? 'crack' : ''}">${n}</span>`).join(''); };

  /* ---- aiming: the nearest hot thing to the middle of the view ---- */
  const pr = V(); function pickAim() {
    let best = null, bs = 1e9; const list = []; if (Giant.mode !== 'off') for (const v of Giant.vents) if (Giant.alive(v.j)) list.push({ p: Giant.world(v), w: v.id === 'furnace' ? Giant.openNow() ? -.25 : -.05 : v.w || 0, v }); for (const t of W.tanks) if (!t.dead) list.push({ p: V(t.body.position.x, 26, t.body.position.z), w: Giant.tank === t && /totank|drink/.test(Giant.mode) ? -.1 : (Giant.mode === 'frozen' || Giant.heat > 60) && t.home.distanceTo(Giant.pos()) < 50 ? .05 : .3, tank: t });
    const o = U.mid(); for (const c of list) { pr.copy(c.p).project(cam); if (pr.z > 1 || Math.abs(pr.x) > 1.05 || Math.abs(pr.y) > 1.05) continue; let s = Math.hypot(pr.x, pr.y - .15) + c.w; if (c.v) { const d = c.p.clone().sub(o), L = d.length(), h = U.cast(o, d.divideScalar(L), L); if (h && L - h.d > 11) s += .9; } if (s < bs) { bs = s; best = c; } } return best;
  }

  /* ---- where the cable would catch: the hold closest to the middle of the view ---- */
  const cr = new T.Raycaster(), pick2 = new T.Vector2(); let grab = null, grabT = 0; const SPOTS = [[0, .12], [0, .34], [.16, .22], [-.16, .22], [0, .58], [.34, .3], [-.34, .3], [.2, .5], [-.2, .5], [0, -.12], [0, .8], [.5, .1], [-.5, .1], [.3, .75], [-.3, .75]];
  H.findHook = () => { const o = U.mid(), max = U.REACH(); let best = null, bs = 1e9; for (const [x, y] of SPOTS) { pick2.set(x, y); cr.setFromCamera(pick2, cam); const d = cr.ray.direction, eye = cr.ray.origin; let h = Giant.mode !== 'off' ? U.cast(eye.clone().addScaledVector(d, cam.near), d, 200) : null; const w = solidHit(eye, d, h ? h.d : 200); if (w < (h ? h.d : 200) - .5) h = { p: eye.clone().addScaledVector(d, w), d: w, j: null }; if (!h) continue; const v = h.p.clone().sub(o), L = v.length(); if (L < 9 || L > max) continue; if (U.mode === 'on' && h.p.y < o.y - 12) continue; v.divideScalar(L); const c = Giant.mode !== 'off' && U.cast(o.clone().addScaledVector(U.mode === 'on' ? U.n : UP, 1.5), v, L); if (c && c.d < L - 4) continue; const s = Math.hypot(x, y - .25) + (h.j ? 0 : .35) + (h.p.y < o.y + 4 ? .2 : 0); if (s < bs) { bs = s; best = h; } } for (const g of Giant.grabs ? Giant.grabs() : []) { pr.copy(g.p).project(cam); if (pr.z > 1 || Math.abs(pr.x) > .7 || Math.abs(pr.y) > .85) continue; const L = g.p.distanceTo(o); if (L < 5 || L > max || U.at && U.at.j === g.j) continue; const s = Math.hypot(pr.x, pr.y - .2) * .5 - .1; if (s < bs) { bs = s; best = { p: g.p, d: L, j: g.j }; } } if (best && best.j && !best.j.jet && U.mode === 'ground' && Giant.tieable && Giant.mode !== 'frozen') best.tie = Fight.leg(best.j); return best; };

  /* ---- one step of the whole game. It draws nothing, so it can also be run fast ---- */
  let cabled = false, wasC = false, rt = 0; H.update = dt => {
    sayT -= dt; if (Fight.cracked > 0 !== wasC) { wasC = Fight.cracked > 0; chips(); }
    if (H.state === 'play') {
      clock += U.dead ? 0 : dt; const f = V(-Math.sin(view.yaw), 0, -Math.cos(view.yaw)), r = V(Math.cos(view.yaw), 0, -Math.sin(view.yaw)), move = f.multiplyScalar(I.y).add(r.multiplyScalar(I.x)); if (move.length() > 1) move.normalize(); U.moveKey = move.length() > .1;
      lockT -= dt; if (lockT <= 0) { lockT = .15; lock = pickAim(); } else if (lock && lock.v) lock.p = Giant.world(lock.v); const aim = lock ? lock.p : cam.position.clone().addScaledVector(cam.getWorldDirection(V()), 150);
      U.inside = Giant.inside(U);
      W.step(dt); Giant.step(dt, U.mid()); U.step(dt, { move, wall: [I.x, I.y], jump: I.jump, slam: I.slam, dash: I.dash, drive: I.drive, fire: I.fire, aim }); I.jump = I.slam = I.dash = false; grabT -= dt; if (!U.rope && grabT <= 0) { grabT = .12; grab = H.findHook(); } if (I.cable && !cabled && !U.rope && grab) { U.cable(grab); once(grab.tie ? 'tie' : 'cable', grab.tie ? 'Cable both legs together and it will trip' : 'Hold to reel in. Let go to fly', 5, 4); } if (!I.cable && U.rope && !U.rope.tie) U.unhook(); cabled = I.cable;
      if (finaleT > 0) { finaleT -= dt; if (finaleT <= 0) { Giant.finale(); if (U.mode === 'on' && !Giant.keep) { U.letGo(Giant.throwDir().multiplyScalar(24).add(V(0, 12, 0))); U.no = 2; } say(Giant.TEXT.fold, 6, 8); chips(); } }
      if (runT > 0) { runT -= dt; if (Math.random() < dt * 8) W.sparks(Giant.pos().add(V(rnd(-20, 20), rnd(20, 55), rnd(-30, 10))), 10, 1.4); W.shake = Math.max(W.shake, .25); if (runT <= 0) { if (U.mode === 'on') { U.letGo(V(rnd(-1, 1) * 10, 22, 34)); U.no = 9; } U.safe = 9; W.record(); Giant.collapse(); view.pull = 5; say('', 0, 9); winT = 7.2; } }
      if (winT > 0) { winT -= dt; U.safe = 1; if (winT <= 0) { if (H.calmReplay) H.win(); else { screen('replay'); rt = 0; } } }
      if (deadT > 0) { deadT -= dt; if (deadT <= 0) lost(); }
      if (U.near()) once('slam', 'Slam it. That also dumps your heat', 6, 4);
    } else if (H.state === 'replay') { rt += dt * (rt < .5 ? .7 : .42); W.fx(dt * .5); W.play(rt); if (rt > 5.4) H.win(); } else if (H.state === 'menu' || H.state === 'dead') { W.step(dt); Giant.step(dt, V(20, 0, 60)); }
    look(dt);
  };

  /* ---- camera ---- */
  const seen = V(), dir = V(), _q = new T.Quaternion(), _o = V(), _d = V(), boxHit = (o, d, best, p, q, h) => { _q.set(q.x, q.y, q.z, q.w).invert(); _o.set(o.x - p.x, o.y - p.y, o.z - p.z).applyQuaternion(_q); _d.copy(d).applyQuaternion(_q); let a = 0, b = best; for (const k of ['x', 'y', 'z']) { if (Math.abs(_d[k]) < 1e-5) { if (Math.abs(_o[k]) > h[k]) return best; continue; } let t0 = (-h[k] - _o[k]) / _d[k], t1 = (h[k] - _o[k]) / _d[k]; if (t0 > t1) [t0, t1] = [t1, t0]; a = Math.max(a, t0); b = Math.min(b, t1); } return a < b && a > 0 ? a : best; };
  const solidHit = (o, d, far) => { for (const s of W.solids) far = boxHit(o, d, far, s.body.position, s.body.quaternion, s.half); for (const s of W.bodies) if (!s.dead && s.half.lengthSq() > 9) far = boxHit(o, d, far, s.body.position, s.body.quaternion, s.half); return far; };
  function look(dt) {
    if (H.state === 'replay') { const c = Giant.pos(), k = rt / 5.4, a = k < .42 ? .5 + k * .5 : 2.3 + k * .7, d = k < .42 ? 74 : 104; cam.near = .5; cam.updateProjectionMatrix(); cam.position.set(clamp(c.x + Math.sin(a) * d, W.view[0], W.view[1]), k < .42 ? 6 : 56, clamp(c.z + Math.cos(a) * d, W.view[2], W.view[3])); cam.lookAt(c.x, k < .42 ? 34 - 40 * k : 12, c.z); cam.position.y += Math.sin(W.time * 53) * W.shake * .4 * (calm ? 0 : 1); W.light(V(c.x, 0, c.z)); W.ear = cam.position; return; } if (H.state === 'menu') { cam.near = .5; cam.updateProjectionMatrix(); const a = W.time * .05 + .5; if (W.arena === 'docks') { const b = Math.sin(a * .8) * .75; cam.position.set(Math.sin(b) * 128, 14, -62 + Math.cos(b) * 128); cam.lookAt(0, 34, -66); W.light(V(0, 0, -10)); W.ear = cam.position; return; } if (W.arena === 'wrecks') { const b = .39 + Math.sin(a) * .5; cam.position.set(Math.sin(b) * 104, 21, Math.cos(b) * 104); cam.lookAt(0, 33, 0); W.light(V(0, 0, 0)); W.ear = cam.position; return; } cam.position.set(Math.sin(a) * 96, 16, Math.cos(a) * 96 + 8); cam.lookAt(0, 47, -12); W.light(V(0, 0, 0)); W.ear = cam.position; return; }
    const wall = U.mode === 'on' && !U.flat, on = U.mode === 'on', c = Giant.pos(), near = k => 1 - Math.exp(-dt * k); view.idle += dt; view.pull = Math.max(0, view.pull - dt); view.kick = Math.max(0, (view.kick || 0) - dt * 5);
    if (I.lx || I.ly) { view.yaw -= I.lx; view.pitch = clamp(view.pitch + I.ly, -.75, 1.25); view.idle = 0; I.lx = I.ly = 0; }
    if (view.idle > 1.6) { let to = null; if (!on) to = Math.atan2(U.p.x - c.x, U.p.z - c.z); else if (I.y > .3 && Math.abs(I.x) < .5) to = null; else if (Math.abs(I.x) > .3) to = view.yaw - I.x * .5; if (to !== null) view.yaw += wrap(to - view.yaw) * near(I.y < -.4 ? .3 : 1.1); if (!on) view.pitch += (.1 - view.pitch) * near(1.1); }
    const m = U.mid(), size = U.h * 1.1; view.at.lerp(m, near(on ? 11 : 16)); if (view.at.distanceTo(m) > 9) view.at.lerp(m, .3); let want = U.inside ? 13 : (on ? 17 : 13) + size; if (view.pull > 0) want = view.pull > .7 ? 78 : want; view.dist += (want - view.dist) * near(view.pull > 0 ? 3 : 2.6);
    const o = view.at.clone().addScaledVector(on ? U.n : UP, on ? 1.5 : 0), free = (yaw, pitch, want) => { dir.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)); const h = Giant.mode !== 'off' && U.cast(o, dir, want); return Math.min(solidHit(view.at, dir, want), h ? h.d : want); };
    view.scan = (view.scan || 0) - dt; if (on && view.idle > 1.6 && view.scan < 0) { // look for the clearest side to watch from
      view.scan = .3; let best = -1e9; view.to = null; for (const a of [0, .5, -.5, 1.1, -1.1, 1.8, -1.8]) for (const p of wall ? [.16, .6, -.3] : [.42, .8, .15]) { const y = (wall ? Math.atan2(U.n.x, U.n.z) : view.yaw) + a, s = Math.min(1, free(y, p, want) / want) * 3 - Math.abs(a) * .5 - Math.abs(p - (wall ? .16 : .42)) * .5 - Math.abs(wrap(y - view.yaw)) * .15; if (s > best) { best = s; view.to = [y, p]; } } }
    if (on && view.idle > 1.6 && view.to) { view.yaw += wrap(view.to[0] - view.yaw) * near(2.4); view.pitch += (view.to[1] - view.pitch) * near(2.4); }
    let far = free(view.yaw, view.pitch, view.dist) - 1.2; const tight = Math.min(view.dist, U.h * 1.15 + 5); view.cut = far < tight - (view.cut ? 0 : 1.5); if (view.cut) far = tight; // no room: look through what is in the way instead of pressing up against it
    view.real = view.real === undefined ? far : far < view.real ? far : view.real + (far - view.real) * near(4); const clip = view.cut ? Math.max(.5, view.real - U.h * .62) : .5; if (Math.abs(clip - cam.near) > .01) { cam.near = clip; cam.updateProjectionMatrix(); } dir.set(Math.sin(view.yaw) * Math.cos(view.pitch), Math.sin(view.pitch), Math.cos(view.yaw) * Math.cos(view.pitch));
    cam.position.copy(view.at).addScaledVector(dir, view.real); const g = W.ground(cam.position.x, cam.position.z) + 1.4; if (cam.position.y < g) cam.position.y = g; if (W.level) { const l = W.level(cam.position.x, cam.position.z) + 1.5; if (!W.onQuay(cam.position.x, cam.position.z) && cam.position.y < l) cam.position.y = l; }
    const lift = on ? .1 : view.pull > 0 ? .3 : .26, k = calm ? 0 : W.shake * .5 + view.kick * .25; view.up += (lift - view.up) * near(3); cam.quaternion.setFromEuler(new T.Euler(-view.pitch + view.up, view.yaw, Math.sin(W.time * 31) * k * .012, 'YXZ')); cam.position.x += Math.sin(W.time * 47) * k; cam.position.y += Math.sin(W.time * 53 + 1) * k;
    W.ear = seen.copy(cam.position); W.light(on ? V(U.p.x * .5, 0, U.p.z * .5) : V(U.p.x * .6, 0, U.p.z * .6)); W.wind(.015 + clamp(U.v.length() / 200, 0, .2) + (on ? U.p.y / 1400 : 0));
  }

  /* ---- HUD ---- */
  const marks = Array.from({ length: 12 }, () => { const d = document.createElement('i'); $('marks').append(d); return d; }), put = (el, p) => { pr.copy(p).project(cam); const show = pr.z < 1 && Math.abs(pr.x) < .97 && Math.abs(pr.y) < .95; el.style.display = show ? 'block' : 'none'; if (show) el.style.transform = `translate(${((pr.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - pr.y) / 2 * innerHeight).toFixed(1)}px)`; };
  const iced = () => Giant.iced ? Giant.iced() : Giant.mode === 'frozen' ? Giant.freeze : 0;
  function hud(dt) {
    if (sayT <= 0) { $('say').classList.remove('on'); sayRank = 0; } flash = Math.max(0, flash - dt * 2.5); $('flash').style.opacity = flash * .5; if (H.state !== 'play') return;
    $('hull').style.transform = `scaleX(${U.hull / U.max})`; $('heat').style.transform = `scaleX(${U.heat / 100})`; $('heatbar').classList.toggle('hot', U.heat > 75); $('gheat').style.transform = `scaleX(${Giant.mode === 'off' ? 0 : Giant.heat / 100})`; $('boss').classList.toggle('ice', iced() > 0);
    $('state').textContent = iced() > 0 ? (Giant.mode === 'frozen' ? 'Frozen ' : 'Arm frozen ') + Math.ceil(iced()) + ' s' : runT > 0 ? 'Run ' + Math.ceil(runT) + ' s' : Giant.mode === Giant.finalMode ? Giant.TEXT.big : '';
    const n = U.near(), live = (Giant.targets || []).filter(t => t.hp > 0 && !t.shut), show = U.mode === 'on' || iced() > 0 || Giant.mode === Giant.finalMode; const tips = Giant.tips ? Giant.tips() : []; marks.forEach((el, i) => { const tip = tips[marks.length - 1 - i]; if (tip) { put(el, tip.p); el.className = 'near'; return; } const t = show && Giant.mode !== 'off' && live[i]; if (!t || t.hp <= 0 || t.shut || !Giant.alive(t.j)) { el.style.display = 'none'; return; } put(el, Giant.world(t)); el.className = (t === n ? 'near ' : '') + (t.part === 'weak' ? 'weak' : ''); });
    if (lock && !U.driving) { put($('lock'), lock.p); $('lock').className = I.fire ? 'on' : ''; } else $('lock').style.display = 'none'; $('bSlam').classList.toggle('go', !!n || tips.some(t => t.p.distanceTo(U.mid()) < 10)); $('bCable').classList.toggle('go', !!grab); if (grab && !U.rope && (U.mode !== 'ground' || iced() > 0 || W.ships || grab.tie || Giant.mode === Giant.finalMode)) { put($('hook'), grab.p); $('hook').className = grab.tie ? 'leg' : ''; } else $('hook').style.display = 'none'; $('bDodge').classList.toggle('dim', U.mode === 'on');
  }

  /* ---- controls ---- */
  const keys = new Set(), clear = () => { keys.clear(); stick = null; eye = null; mouse = false; for (const k in held) delete held[k]; $('stick').style.display = 'none'; for (const b of UI.root.querySelectorAll('.down')) b.classList.remove('down'); }, K = { KeyQ: 1, KeyW: 1, KeyA: 1, KeyS: 1, KeyD: 1, KeyJ: 1, ShiftLeft: 1, ShiftRight: 1, Space: 1, KeyE: 1, KeyK: 1, ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1 }; let shiftAt = 0;
  L(window, 'pointerdown', e => { const t = e.pointerType === 'touch'; if (t !== touch) pads(t); });
  L(window, 'keydown', e => { if (e.code === 'Escape' || e.code === 'KeyP') { pause(); return; } if (H.state !== 'play' || !K[e.code]) return; e.preventDefault(); if (e.repeat) return; keys.add(e.code); if (e.code === 'Space') I.jump = true; if (e.code === 'KeyE' || e.code === 'KeyK') I.slam = true; if (e.code.startsWith('Shift')) { I.dash = true; shiftAt = performance.now(); } });
  L(window, 'keyup', e => keys.delete(e.code)); L(window, 'blur', () => { keys.clear(); stick = null; mouse = false; pause(); }); L(document, 'visibilitychange', () => document.hidden && pause());
  let stick = null, eye = null, mouse = false; const cv = HOST.canvas, held = {};
  L(cv, 'pointerdown', e => { if (H.state !== 'play') return; if (e.pointerType === 'mouse') { if (e.button === 2) { I.slam = true; return; } mouse = true; if (!document.pointerLockElement) try { const q = cv.requestPointerLock?.(); q?.catch?.(() => 0); } catch (x) {} cv.setPointerCapture?.(e.pointerId); return; } try { cv.setPointerCapture(e.pointerId); } catch (x) {} if (e.clientX < innerWidth * .45 && !stick) { stick = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; $('stick').style.cssText = `display:block;left:${e.clientX}px;top:${e.clientY}px`; $('knob').style.transform = ''; } else if (!eye) eye = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  const turn = (x, y, k) => { I.lx = (I.lx || 0) + x * k; I.ly = (I.ly || 0) + y * k; };
  L(window, 'pointermove', e => { if (H.state !== 'play') return; if (e.pointerType === 'mouse') { if (document.pointerLockElement || mouse) turn(e.movementX, e.movementY, .0026); return; } if (stick && e.pointerId === stick.id) { let x = e.clientX - stick.x, y = e.clientY - stick.y; const l = Math.hypot(x, y), m = 52; if (l > m) { x *= m / l; y *= m / l; } stick.dx = x / m; stick.dy = -y / m; $('knob').style.transform = `translate(${x}px,${y}px)`; } else if (eye && e.pointerId === eye.id) { turn(e.clientX - eye.x, e.clientY - eye.y, .0062); eye.x = e.clientX; eye.y = e.clientY; } });
  const up = e => { if (e.pointerType === 'mouse') mouse = false; if (stick && e.pointerId === stick.id) { stick = null; $('stick').style.display = 'none'; } if (eye && e.pointerId === eye.id) eye = null; }; L(window, 'pointerup', up); L(window, 'pointercancel', up); L(window, 'contextmenu', e => { if (H.state === 'play') e.preventDefault(); });
  const hold = (id, down, end) => { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {} b.classList.add('down'); held[id] = performance.now(); held[id + 'p'] = [e.clientX, e.clientY]; down && down(); }); b.addEventListener('pointermove', e => { const p = held[id + 'p']; if (p && id === 'bFire') { turn(e.clientX - p[0], e.clientY - p[1], .0062); held[id + 'p'] = [e.clientX, e.clientY]; } }); const u = () => { b.classList.remove('down'); delete held[id]; delete held[id + 'p']; }; b.addEventListener('pointerup', u); b.addEventListener('pointercancel', u); };
  hold('bFire'); hold('bJump', () => I.jump = true); hold('bSlam', () => I.slam = true); hold('bDodge', () => I.dash = true); hold('bCable');
  H.poll = () => { const k = c => keys.has(c) ? 1 : 0; I.x = k('KeyD') - k('KeyA'); I.y = k('KeyW') - k('KeyS'); if (stick) { I.x = stick.dx; I.y = stick.dy; } I.cable = !!(k('KeyQ') || held.bCable); I.fire = !!(mouse || k('KeyJ') || held.bFire); const t = performance.now(); I.drive = !!((k('ShiftLeft') || k('ShiftRight')) && t - shiftAt > 240 || held.bDodge && t - held.bDodge > 240); const lx = k('ArrowRight') - k('ArrowLeft'), ly = k('ArrowDown') - k('ArrowUp'); if (lx || ly) turn(lx, ly, .035); };

  /* ---- first screen ---- */
  H.pick = SMALL.includes(store.get('mech')) ? store.get('mech') : 'temper';
  const spec = id => Mechs.SPECS.find ? Mechs.SPECS.find(s => s.id === id) : Mechs.SPECS[id], grid = $('grid'); for (const id of SMALL) { const s = spec(id), b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img src="img/${id}.jpg" alt="" width="72" height="72"><span>${s.name}</span><small>${s.height} m</small>`; b.setAttribute('aria-pressed', id === H.pick); b.onclick = () => { H.pick = id; store.set('mech', id); for (const x of grid.children) x.setAttribute('aria-pressed', x === b); }; grid.append(b); }
  Giant = GIANTS.find(g => g.id === store.get('giant')) || Crucible; const row = $('giants'); for (const g of GIANTS) { const b = document.createElement('button'); b.type = 'button'; const best = store.get('best-' + g.id); b.innerHTML = `${g.name}<small>${best ? 'Best ' + clockText(best) : g.about}</small>`; b.setAttribute('aria-pressed', g === Giant); b.onclick = () => { if (g === Giant) return; Giant = g; store.set('giant', g.id); for (const x of row.querySelectorAll('button:not(.loot)')) x.setAttribute('aria-pressed', x === b); home(); }; row.append(b); }
  Loot.on = box.wear && box.loot && box.loot[box.wear] ? box.wear : null; const lootRow = () => { for (const x of row.querySelectorAll('.loot')) x.remove(); for (const id in Loot.L) { if (!(box.loot || {})[id]) continue; const b = document.createElement('button'); b.type = 'button'; b.className = 'loot'; b.innerHTML = `${Loot.L[id].name}<small>${Loot.on === id ? 'Wearing it' : 'Put it on'}</small>`; b.setAttribute('aria-pressed', Loot.on === id); b.onclick = () => { Loot.on = Loot.on === id ? null : id; store.set('wear', Loot.on); lootRow(); trait(); }; row.append(b); } };
  $('go').onclick = () => H.start(true); $('leave').onclick = () => HOST.exit(); $('leave').hidden = !!HOST.solo; $('skip').onclick = () => H.win(); $('pauseB').onclick = pause;
  const trait = () => { $('trait').textContent = spec(H.pick).name + ': ' + U.trait(H.pick).toLowerCase() + (Loot.on ? '. ' + Loot.L[Loot.on].name + ': ' + Loot.L[Loot.on].does : ''); }; lootRow(); trait(); H.lootRow = lootRow; { const row = $('giants'), see = () => { const b = row.querySelector('[aria-pressed=true]'); if (b) row.scrollLeft = b.offsetLeft - row.offsetLeft - 40; }; L(row, 'click', () => setTimeout(see, 0)); setTimeout(see, 0); } L(grid, 'click', trait); setTimeout(() => { const b = grid.querySelector('[aria-pressed=true]'); if (b) grid.scrollLeft = b.offsetLeft - grid.clientWidth / 2 + 46; });

  /* ---- drawing ---- */
  let k0 = 1, slowT = 0; const size = () => { const low = HOST.settings.quality === 'low'; calm = still(); W.sun.castShadow = !low; W.ren.setPixelRatio(Math.max(.7, HOST.ratio() * k0)); W.ren.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 1 ? 74 : cam.aspect < 1.4 ? 62 : 56; cam.updateProjectionMatrix(); }; size();
  home(); U.step(.001, { move: V(), wall: [0, 0] });
  H.draw = () => { hud(1 / 60); W.ren.render(W.scene, cam); };
  H.step = dt => { const real = Math.min(.1, dt); if (H.manual) return; H.poll(); let left = Math.min(.06, real); while (left > .0005) { const d = Math.min(left, 1 / 50); H.update(d); left -= d; if (H.state === 'win' || H.state === 'dead') break; } hud(real); W.ren.render(W.scene, cam); slowT = real > .028 ? slowT + real : Math.max(0, slowT - real); if (slowT > 2 && k0 > .5) { slowT = 0; k0 *= .8; if (k0 < .7 && W.sun.shadow.mapSize.x > 1024) { W.sun.shadow.mapSize.set(1024, 1024); W.sun.shadow.map?.dispose(); W.sun.shadow.map = null; } size(); } };
  H.close = () => { off.abort(); document.exitPointerLock?.(); W.hush(); const gone = new Set(), kill = o => { if (o && o.dispose && !gone.has(o)) { gone.add(o); o.dispose(); } }; W.scene.traverse(o => { kill(o.geometry); for (const m of [].concat(o.material || [])) kill(m); }); W.skies().forEach(kill); W.sun.shadow.map?.dispose(); W.ren.renderLists.dispose(); };
  HOST.takeOver({ step: H.step, resize: size, close: H.close }); W.audio();
  if (HOST.debug) HOST.debug({ HUNT: H, World: W, Player: U, Fight, Loot, T, V, UP, clamp, giant: () => Giant });
  return H;
})();

} };
})();
