// PokéAPI data/v2/csv: items, item_categories, item_flavor_text and version_groups.
// First generation with English item text, starting with the Gen III calculator.
export const itemGroups: Record<number, string[]> = {
  3: 'aguav-berry amulet-coin apicot-berry aspear-berry black-belt black-glasses bright-powder charcoal cheri-berry chesto-berry choice-band cleanse-tag deep-sea-scale deep-sea-tooth dragon-fang enigma-berry everstone figy-berry focus-band ganlon-berry grepa-berry hard-stone hondew-berry iapapa-berry kelpsy-berry kings-rock lansat-berry lax-incense leftovers leppa-berry liechi-berry light-ball lucky-egg lucky-punch lum-berry macho-brace magnet mago-berry mental-herb metal-coat metal-powder miracle-seed mystic-water never-melt-ice oran-berry pecha-berry persim-berry petaya-berry poison-barb pomeg-berry qualot-berry quick-claw rawst-berry salac-berry scope-lens sea-incense sharp-beak shell-bell silk-scarf silver-powder sitrus-berry smoke-ball soft-sand soothe-bell soul-dew spell-tag starf-berry stick tamato-berry thick-club twisted-spoon white-herb wiki-berry'.split(
    ' ',
  ),
  4: 'adamant-orb babiri-berry big-root black-sludge charti-berry chilan-berry choice-scarf choice-specs chople-berry coba-berry colbur-berry custap-berry damp-rock destiny-knot draco-plate dread-plate earth-plate expert-belt fist-plate flame-orb flame-plate focus-sash full-incense grip-claw griseous-orb haban-berry heat-rock icicle-plate icy-rock insect-plate iron-ball iron-plate jaboca-berry kasib-berry kebia-berry lagging-tail life-orb light-clay luck-incense lustrous-orb meadow-plate metronome micle-berry mind-plate muscle-band occa-berry odd-incense passho-berry payapa-berry power-anklet power-band power-belt power-bracer power-herb power-lens power-weight pure-incense quick-powder razor-claw razor-fang rindo-berry rock-incense rose-incense rowap-berry shed-shell shuca-berry sky-plate smooth-rock splash-plate spooky-plate sticky-barb stone-plate tanga-berry toxic-orb toxic-plate wacan-berry wave-incense wide-lens wise-glasses yache-berry zap-plate zoom-lens'.split(
    ' ',
  ),
  5: 'absorb-bulb air-balloon binding-band burn-drive cell-battery chill-drive douse-drive eject-button eviolite float-stone red-card ring-target rocky-helmet shock-drive'.split(
    ' ',
  ),
  6: 'assault-vest kee-berry luminous-moss maranga-berry pixie-plate roseli-berry safety-goggles snowball weakness-policy'.split(
    ' ',
  ),
  7: 'adrenaline-orb electric-seed grassy-seed misty-seed protective-pads psychic-seed terrain-extender'.split(
    ' ',
  ),
  8: 'blunder-policy eject-pack heavy-duty-boots room-service rusted-shield rusted-sword throat-spray utility-umbrella'.split(
    ' ',
  ),
  9: 'ability-shield booster-energy clear-amulet cornerstone-mask covert-cloak fairy-feather hearthflame-mask loaded-dice mirror-herb punching-glove wellspring-mask'.split(
    ' ',
  ),
}

// First generation with an evolution, from pokemon_species, starting when Eviolite debuted.
// Regional species that require a specific form are listed separately.
export const evolutionGroups: Record<number, string[]> = {
  5: 'abra aipom anorith archen aron axew azurill bagon baltoy barboach bayleef beldum bellsprout bidoof blitzle boldore bonsly bronzor budew buizel bulbasaur buneary burmy cacnea carvanha cascoon caterpie chansey charmander charmeleon cherubi chikorita chimchar chinchou chingling clamperl clefairy cleffa combee combusken corphish cottonee cranidos croagunk croconaw cubchoo cubone cyndaquil darumaka deerling deino dewott diglett doduo dragonair dratini drifloon drilbur drowzee ducklett duosion dusclops duskull dwebble eelektrik eevee ekans electabuzz electrike elekid elgyem exeggcute feebas ferroseed finneon flaaffy foongus fraxure frillish gabite gastly geodude gible glameow gligar gloom golbat goldeen golett gothita gothorita graveler grimer grotle grovyle growlithe gulpin gurdurr happiny haunter herdier hippopotas hoothoot hoppip horsea houndour igglybuff ivysaur jigglypuff joltik kabuto kadabra kakuna karrablast kirlia klang klink koffing krabby kricketot krokorok lairon lampent larvesta larvitar ledyba lickitung lileep lillipup litwick lombre lotad loudred luxio machoke machop magby magikarp magmar magnemite magneton makuhita mankey mantyke mareep marill marshtomp meditite meowth metang metapod mienfoo mime-jr minccino misdreavus monferno mudkip munchlax munna murkrow natu nidoran-f nidoran-m nidorina nidorino nincada nosepass numel nuzleaf oddish omanyte onix oshawott palpitoad panpour pansage pansear paras patrat pawniard petilil phanpy pichu pidgeotto pidgey pidove pignite pikachu piloswine pineco piplup poliwag poliwhirl ponyta poochyena porygon porygon2 prinplup psyduck pupitar purrloin quilava ralts rattata remoraid rhydon rhyhorn riolu roggenrola roselia rufflet sandile sandshrew scraggy scyther seadra sealeo seedot seel sentret servine sewaddle shelgon shellder shellos shelmet shieldon shinx shroomish shuppet silcoon skiploom skitty skorupi slakoth slowpoke slugma smoochum sneasel snivy snorunt snover snubbull solosis spearow spheal spinarak spoink squirtle staravia starly staryu stunky sunkern surskit swablu swadloon swinub taillow tangela teddiursa tentacool tepig timburr tirtouga togepi togetic torchic totodile tranquill trapinch treecko trubbish turtwig tympole tynamo tyrogue vanillish vanillite venipede venonat vibrava vigoroth voltorb vullaby vulpix wailmer wartortle weedle weepinbell whirlipede whismur wingull woobat wooper wurmple wynaut yamask yanma zigzagoon zorua zubat zweilous'.split(
    ' ',
  ),
  6: 'amaura bergmite binacle braixen bunnelby chespin clauncher doublade espurr fennekin flabebe fletchinder fletchling floette froakie frogadier goomy helioptile honedge inkay litleo noibat pancham phantump pumpkaboo quilladin scatterbug skiddo skrelp sliggoo spewpa spritzee swirlix tyrunt'.split(
    ' ',
  ),
  7: 'bounsweet brionne charjabug cosmoem cosmog crabrawler cutiefly dartrix dewpider diglett-alola fomantis geodude-alola graveler-alola grimer-alola grubbin hakamo-o jangmo-o litten mareanie meltan meowth-alola morelull mudbray pikipek poipole popplio rattata-alola rockruff rowlet salandit sandshrew-alola sandygast steenee stufful torracat trumbeak type-null vulpix-alola wimpod yungoos'.split(
    ' ',
  ),
  8: 'applin arrokuda blipbug carkol chewtle clobbopus corsola-galar corvisquire cufant darumaka-galar dottler drakloak dreepy drizzile farfetchd-galar gossifleur grookey hatenna hattrem impidimp kubfu linoone-galar meowth-galar milcery morgrem mr-mime-galar nickit ponyta-galar raboot rolycoly rookidee scorbunny silicobra sinistea sizzlipede skwovet slowpoke-galar snom sobble stantler thwackey toxel ursaring wooloo yamask-galar yamper zigzagoon-galar'.split(
    ' ',
  ),
  9: 'arctibax basculin-white-striped bisharp bramblin capsakid cetoddle charcadet crocalor dipplin dolliv dunsparce duraludon fidough finizen flittle floragato frigibax fuecoco gimmighoul girafarig glimmet greavard growlithe-hisui lechonk maschiff nacli naclstack nymble pawmi pawmo poltchageist primeape quaxly quaxwell qwilfish-hisui rellor shroodle smoliv sneasel-hisui sprigatito tadbulb tandemaus tarountula tinkatink tinkatuff toedscool varoom voltorb-hisui wattrel wiglett wooper-paldea'.split(
    ' ',
  ),
}
