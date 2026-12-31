import { expect }    from 'chai'
import { Color, Vector3 } from 'three'
import { Colors, ColorPalette } from '../../sources/common/datamaps/colors.js'
import { Directions } from '../../sources/common/datamaps/directions.js'


describe( 'datamapsUnits', function () {

	describe( 'Colors', function () {

		it( 'is a frozen enum', function () {
			expect( Object.isFrozen( Colors ) ).to.equal( true )
		} )

		it( 'maps css names to three Color instances', function () {
			expect( Colors.Black ).to.be.instanceOf( Color )
			expect( Colors.Black.getHexString() ).to.equal( '000000' )
			expect( Colors.Red.getHexString() ).to.equal( 'ff0000' )
			expect( Colors.White.getHexString() ).to.equal( 'ffffff' )
		} )

		it( 'keeps the alias entries on the same hex', function () {
			expect( Colors.Aqua.getHexString() ).to.equal( Colors.Cyan.getHexString() )
			expect( Colors.Fuchsia.getHexString() ).to.equal( Colors.Magenta.getHexString() )
			expect( Colors.Gray.getHexString() ).to.equal( Colors.Grey.getHexString() )
			expect( Colors.DarkSlateGray.getHexString() ).to.equal( Colors.DarkSlateGrey.getHexString() )
		} )

		it( 'toString lists every key in insertion order', function () {
			const description = Colors.toString()
			expect( description.startsWith( 'Black, Navy, ' ) ).to.equal( true )
			expect( description.endsWith( 'White' ) ).to.equal( true )
		} )

		it( 'includes matches by reference only', function () {
			expect( Colors.includes( Colors.Black ) ).to.equal( true )
			expect( Colors.includes( new Color( '#000000' ) ) ).to.equal( false )
			expect( Colors.includes( 'Black' ) ).to.equal( false )
		} )

	} )

	describe( 'ColorPalette', function () {

		it( 'crashes on construction, none of the color slots is ever created', function () {
			expect( () => new ColorPalette( {} ) ).to.throw( TypeError, /Cannot read properties of undefined/ )
		} )

		it( 'crashes even with a full palette, the fallback branches all write this.default', function () {
			expect( () => new ColorPalette( {
				default: Colors.Black, intersected: Colors.Red, selected: Colors.Green,
				active: Colors.Blue, inactive: Colors.Yellow, enabled: Colors.Cyan, disabled: Colors.Gray
			} ) ).to.throw( TypeError, /Cannot read properties of undefined/ )
		} )

		it.skip( 'BUG ColorPalette never creates its default/intersected/selected/active/inactive/enabled/disabled slots', function () {} )
		it.skip( 'BUG ColorPalette fallback branches are copy-pasted on this.default', function () {} )

	} )

	describe( 'Directions', function () {

		it( 'exposes the 26 cube directions as normalized Vector3', function () {
			expect( Directions.Left ).to.be.instanceOf( Vector3 )
			expect( Directions.Left.x ).to.equal( -1 )
			expect( Directions.Right.x ).to.equal( 1 )
			expect( Directions.Up.y ).to.equal( 1 )
			expect( Directions.Down.y ).to.equal( -1 )
			expect( Directions.Front.z ).to.equal( 1 )
			expect( Directions.Back.z ).to.equal( -1 )
		} )

		it( 'leaves the Null direction at the origin', function () {
			expect( Directions.Null.length() ).to.equal( 0 )
		} )

		it( 'normalizes the diagonal directions', function () {
			expect( Directions.Left_Down_Back.length() ).to.be.closeTo( 1, 1e-6 )
			expect( Directions.Right_Up_Front.length() ).to.be.closeTo( 1, 1e-6 )
		} )

		it( 'aliases the cardinal directions to the axis vectors', function () {
			expect( Directions.Cardinales.North ).to.equal( Directions.Back )
			expect( Directions.Cardinales.South ).to.equal( Directions.Front )
			expect( Directions.Cardinales.East ).to.equal( Directions.Right )
			expect( Directions.Cardinales.West ).to.equal( Directions.Left )
		} )

		it( 'normalizes the intermediate cardinal directions', function () {
			expect( Directions.Cardinales.North_North_East.length() ).to.be.closeTo( 1, 1e-6 )
			expect( Directions.Cardinales.South_West.length() ).to.be.closeTo( 1, 1e-6 )
		} )

	} )

} )