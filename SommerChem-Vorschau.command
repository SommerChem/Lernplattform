#!/usr/bin/ruby
# Nur auf diesem Mac. Die Vorschau verändert weder Kursdateien noch Freischaltungen.
require 'webrick'
Dir.chdir(__dir__)
port = 18765
host = "127.0.0.1:#{port}"
theme = 'ChemieLK_Abitur2028_Gleichgewicht/assets/js/theme.js'
rules = File.read('freigaben.js', encoding: 'UTF-8')
rules << "\nObject.values(window.kursFreigaben).forEach(rule => { rule.modus = 'alle'; });\n"
design = File.read(theme, encoding: 'UTF-8')
unless design.sub!(/^ +available=Array\.isArray\(earned\).*;$/, '            available=[...Object.keys(worlds),...Object.keys(badges)];')
  abort 'Die Designauswahl hat sich geändert. Bitte Vorschau prüfen.'
end
test = ARGV.include?('--test')
server = WEBrick::HTTPServer.new(
  BindAddress: '127.0.0.1', Port: port, DoNotListen: test, AccessLog: [],
  RequestCallback: proc do |req,res|
    raise WEBrick::HTTPStatus::Forbidden unless req['host'] == host && !req.path.split('/').any? { |part| part.start_with?('.') }
    res['Cache-Control'] = 'no-store'
  end
)
server.mount('/', WEBrick::HTTPServlet::FileHandler, Dir.pwd, FancyIndexing: false, NondisclosureName: ['.*','*.command'])
{'freigaben.js'=>rules, theme=>design}.each do |path,source|
  server.mount_proc('/'+path) do |req,res|
    res['Content-Type'] = 'application/javascript; charset=utf-8'
    res.body = source
  end
end
if test
  require 'stringio'
  ['index.html','freigaben.js',theme,'Naturstoffe/Aminosaeuren/index.html','bilder/W17.jpg','kursdesign.css'].each do |path|
    req = WEBrick::HTTPRequest.new(server.config)
    req.parse(StringIO.new("GET /#{path}?test=1 HTTP/1.1\r\nHost: #{host}\r\n\r\n"))
    res = WEBrick::HTTPResponse.new(server.config)
    server.config[:RequestCallback].call(req,res)
    server.service(req,res)
    abort path unless res.status == 200
    abort path if path == theme && !res.body.include?('available=[...Object.keys(worlds)')
    abort path if path == 'freigaben.js' && !res.body.include?("rule.modus = 'alle'")
    puts "OK #{path}"
  end
  exit
end
trap('INT') { server.shutdown }
puts "SommerChem · Lokale Vorschau auf http://#{host}/"
puts 'Zum Beenden in diesem Fenster Ctrl+C drücken.'
system('/usr/bin/open', "http://#{host}/")
server.start
