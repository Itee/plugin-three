/**
 * @module tests/units/plugin-three.units
 * @desc Unit tests entry for the @itee/plugin-three package.
 *
 * The package entry cannot be imported from Node: the sources carry conditional
 * build markers (// #if IS_BACKEND_SPECIFIC) that are plain comments here, and the
 * backend chain dies on the bson v6 mismatch (see types.unit.mjs and plugin.unit.mjs).
 * The subfiles therefore import the Node-safe sources directly.
 */

import './datamaps.unit.mjs'
import './bitutils.unit.mjs'
import './converters.unit.mjs'
import './types.unit.mjs'
import './plugin.unit.mjs'